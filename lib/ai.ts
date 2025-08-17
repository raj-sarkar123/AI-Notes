// lib/ai.ts
export async function summarizeWithLLM({
  transcript,
  userPrompt,
}: { transcript: string; userPrompt: string }) {
 const modelPrompt = `
You are an assistant that summarizes meeting transcripts.
Follow the user's instruction STRICTLY.
Return only clean bullet points and action items.
Do not add any titles, headings, or introductions.
If there is no content, say "No transcript provided."
User instruction: ${userPrompt}
Transcript (verbatim):
${transcript}
`;


  if (!process.env.GROQ_API_KEY) {
    throw new Error("Missing GROQ_API_KEY in environment variables");
  }

  const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama3-8b-8192",  // Groq LLaMA-3 model
      messages: [
        { role: "system", content: "You are a precise meeting-notes summarizer." },
        { role: "user", content: modelPrompt },
      ],
      temperature: 0.2,
    }),
  });

  if (!resp.ok) {
    const err = await resp.text();
    throw new Error("Groq API error: " + err);
  }

  const data = await resp.json();
  return data.choices?.[0]?.message?.content?.trim() || "";
}
