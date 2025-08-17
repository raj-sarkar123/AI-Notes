# AI Notes Application

A Next.js application for taking and managing notes with AI-powered features.

## Setup Instructions

### Prerequisites
- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ai-notes
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Environment Variables

Copy the example environment file and update it with your credentials:
```bash
cp .env.example .env.local
```

You'll need to set the following environment variables in your `.env.local` file:
- `GROQ_API_KEY`: Your Groq API key for AI features
- `EMAIL_USER`: Email address for sending notifications
- `EMAIL_PASS`: Password for the email account

### Running the Application

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Features

- AI-powered note summarization
- Email notifications
- [Add other features here]

## Project Structure

- `/app`: Next.js application routes and pages
- `/lib`: Utility functions and libraries