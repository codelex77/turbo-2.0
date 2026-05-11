# JARVIS AI Assistant Platform

A production-ready AI assistant platform inspired by Iron Man's JARVIS.

## Tech Stack

- **Frontend:** Next.js 14, React, TailwindCSS, Framer Motion, TypeScript
- **Backend:** Express.js, Node.js, TypeScript
- **Database:** PostgreSQL (via Supabase)
- **Auth:** Supabase Auth + JWT
- **AI:** OpenAI (GPT-4, DALL-E 3)
- **Deployment:** Vercel (Frontend), Railway/Render (Backend)

## Key Features

1. **Neural Chat Interface:** Real-time streaming AI responses with markdown and code support.
2. **Identity Protocol:** Secure authentication via email/password and social providers.
3. **Encrypted Storage:** File management system with AI-powered analysis.
4. **Voice Synchronization:** Real-time voice commands and speech recognition.
5. **AI Toolbelt:** Specialized subsystems for image generation, coding, and brainstorming.
6. **Glassmorphism Design:** Futuristic black and neon blue cinematic UI.

## Getting Started

### Prerequisites

- Node.js 18+
- Supabase Account
- OpenAI API Key

### Backend Setup

1. `cd backend`
2. `npm install`
3. `cp .env.example .env` (Fill in your credentials)
4. `npm run dev`

### Frontend Setup

1. `cd frontend`
2. `npm install`
3. `cp .env.example .env` (Fill in your credentials)
4. `npm run dev`

## Database Schema

Apply the SQL schema found in `backend/schema.sql` to your Supabase/PostgreSQL instance.

## Deployment

### Frontend (Vercel)
Connect your GitHub repo to Vercel and point to the `frontend` directory.

### Backend (Railway/Render)
Connect your GitHub repo and point to the `backend` directory. Use the `npm start` command.

---
"Sometimes you gotta run before you can walk." - Tony Stark
