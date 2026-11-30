# Career Pilot AI

An AI-powered career guidance and placement-readiness application built with React, TypeScript, Express, and Google's Gemini API.

**Status:** Active development

## Overview

Career Pilot AI helps students explore career paths, understand skill gaps, prepare for interviews, and plan project-based learning. The application includes a dashboard, resume analysis, skill intelligence, career predictions, interview preparation, project recommendations, profile settings, and an AI career assistant.

## Verified technology stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Lucide React
- Recharts
- Motion

### Backend
- Node.js
- Express 4
- TypeScript
- Multer for file uploads

### Generative AI
- Google Gemini API via `@google/genai`

### Application logic and storage
- TypeScript weighted skill-matching engine for career recommendations
- JSON file-based persistence for user and profile records
- Browser localStorage for selected client-side application state

> Note: The repository includes Drizzle ORM as a dependency, but the inspected server persistence path currently reads and writes a JSON file. Do not assume a SQL database is configured.

## Features visible in the codebase

- Career dashboard and career profile views
- Resume analysis interface
- Skill intelligence and skill-gap analysis
- Weighted skill-to-career matching
- Career roadmap and project recommendations
- Interview preparation interface
- Gemini-powered AI career assistant
- User registration and login routes
- Resume file upload and parsing support

## Run locally

### Prerequisites
- Node.js
- npm
- A Google Gemini API key

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/bsriramaids2025-lgtm/Career-Pilot-AI.git
   cd Career-Pilot-AI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   JWT_SECRET=replace_with_a_long_random_secret
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open the local URL printed by the development server.

Never commit API keys, JWT secrets, or other credentials. Keep local environment files out of version control.

## Build

```bash
npm run build
```

## Project structure

- `src/components/` - React interface components
- `src/context/` - application context providers
- `src/ml/engine.ts` - weighted career skill-matching logic
- `src/App.tsx` - main application composition and state
- `server.ts` - Express server and API routes
- `database/schema/` - JSON persistence location used by the server

## Roadmap for project documentation

- Add application screenshots and a short demo video.
- Document Gemini prompts and API workflows.
- Add API endpoint documentation.
- Add automated tests and CI checks.
- Document deployment configuration and a verified live demo URL.

## Author

**Sriram B**  
B.Tech, Artificial Intelligence and Data Science  
[GitHub](https://github.com/bsriramaids2025-lgtm) · [LinkedIn](https://www.linkedin.com/in/sri-ram-b-85808b382)
