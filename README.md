# Detective Hawthorne

A premium AI-powered cyber forensics web application where every technical question becomes an official investigation.

## Features

- AI Detective Persona
- Evidence Vault
- Case Archives
- Investigation Workspace
- Dynamic Case Reports
- Technical-only Jurisdiction
- Responsive UI
- Gemini Integration

## Tech Stack

- React
- TypeScript
- Tailwind CSS
- Google Gemini API
- Google AI Studio

## Project Highlights

- Designed and iteratively refined using Google Stitch and Google AI Studio.
- Extensive prompt engineering for consistent AI character behavior.
- Custom UI/UX refinements and detective-themed interaction design.
- Backend guardrails to restrict responses to technical investigations.

## Development Process

This project was developed using Google AI Studio and Stitch as AI-assisted development tools.
The application was iteratively refined through prompt engineering, UI/UX design decisions, debugging, and architectural improvements.

## Screenshots

### Landing Page

![Landing Page](screenshots/active-investigation.jpeg)

### Case Solved

![Dashboard](screenshots/detective-answer.jpeg)

### Out Of Jurisdiction Notice

![Dashboard](screenshots/jurisdiction-denied.jpeg)

### Evidence Vault

![Evidence Vault](screenshots/evidence-vault.jpeg)

### Case Archives

![Investigation Workspace](screenshots/case-archives.jpeg)

### Agency Dossier

![Agency Dossier](screenshots/agency-dossier.jpeg)

## Getting Started

### Prerequisites

- Node.js
- A Google Gemini API key

### Installation

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. Add your Gemini API key:

   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

5. Add your URL where this applet is to be hosted:

   ```env
   APP_URL="MY_APP_URL"
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```
