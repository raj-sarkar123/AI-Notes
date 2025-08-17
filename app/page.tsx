"use client";
import { useState } from "react";

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [prompt, setPrompt] = useState("Summarize in bullet points with key decisions and action items.");
  const [summary, setSummary] = useState("");
  const [recipients, setRecipients] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const onFile = async (file?: File) => {
    if (!file) return;
    const txt = await file.text();
    setTranscript(txt);
  };

  const generate = async () => {
    setMsg("");
    if (!transcript.trim() || !prompt.trim()) {
      setMsg("Please provide transcript and prompt.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript, prompt })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setSummary(data.summary || "");
    } catch (e:any) {
      setMsg(e.message);
    } finally {
      setLoading(false);
    }
  };

  const send = async () => {
    setMsg("");
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipients, summary })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      setMsg("Email sent ✅");
    } catch (e:any) {
      setMsg(e.message);
    }
  };

  return (
    <main style={{ maxWidth: 900, margin: "20px auto", fontFamily: "system-ui", padding: 12 }}>
      <h1>AI Meeting Notes Summarizer</h1>

      <section style={{ marginTop: 16 }}>
        <label>Upload transcript (.txt): </label>
        <input type="file" accept=".txt" onChange={e => onFile(e.target.files?.[0])} />
      </section>

      <section style={{ marginTop: 8 }}>
        <label>Or paste transcript:</label>
        <textarea
          value={transcript}
          onChange={e => setTranscript(e.target.value)}
          rows={10}
          style={{ width: "100%", display: "block" }}
          placeholder="Paste meeting transcript here..."
        />
      </section>

      <section style={{ marginTop: 8 }}>
        <label>Custom instruction/prompt:</label>
        <input
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          style={{ width: "100%" }}
        />
      </section>

      <button onClick={generate} disabled={loading} style={{ marginTop: 12 }}>
        {loading ? "Generating..." : "Generate Summary"}
      </button>

      <section style={{ marginTop: 16 }}>
        <label>Editable Summary:</label>
        <textarea
          value={summary}
          onChange={e => setSummary(e.target.value)}
          rows={12}
          style={{ width: "100%", display: "block" }}
          placeholder="Your AI-generated summary will appear here and can be edited."
        />
      </section>

      <section style={{ marginTop: 8 }}>
        <label>Share via email (comma-separated addresses):</label>
        <input
          value={recipients}
          onChange={e => setRecipients(e.target.value)}
          style={{ width: "100%" }}
          placeholder="ex: ceo@company.com, pm@company.com"
        />
        <button onClick={send} style={{ marginTop: 8 }}>Send Email</button>
      </section>

      {msg && <p style={{ marginTop: 8, color: "crimson" }}>{msg}</p>}

      <p style={{ marginTop: 16, fontSize: 12, opacity: 0.7 }}>
        Tip: keep prompts like “Summarize in 5 bullets for executives” or “Only action items with owners & due dates”.
      </p>
    </main>
  );
}
