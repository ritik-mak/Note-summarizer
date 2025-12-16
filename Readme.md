# Note Summarizer

Professional, minimal AI-powered note summarizer that converts long-form notes into concise bullet points via an OpenAI-compatible provider. This repository contains a small Express backend that calls the OpenAI client and a Vite React frontend.

## Table of contents
- Project overview
- Features
- Tech stack
- Prerequisites
- Installation
- Environment variables
- Running locally
- Testing connectivity to the AI provider
- Troubleshooting
- Project structure
- Contributing
- License

## Project overview

Note Summarizer accepts long notes from the frontend, forwards them to an AI model via the backend, and displays a concise summary to the user. The server centralizes API credentials and error handling so the frontend receives clean status and message responses.

## Features
- Convert long notes into concise bullet-point summaries
- Simple React UI for quick manual use
- Error propagation from provider to client for clearer troubleshooting

## Tech stack
- Frontend: React (Vite)
- Backend: Node.js, Express
- AI client: OpenAI official Node.js client (configured to support provider base URL overrides)

## Prerequisites
- Node.js 22.12+ (or Node 20.19+). Note: older Node versions may produce runtime errors such as `TypeError: crypto.hash is not a function` when running Vite.
- npm
- An OpenAI-compatible API key (OpenAI, OpenRouter, or other provider supporting the same endpoints)

## Installation
1. Clone the repository

	git clone <repository-url>
	cd "Note Summarizer"

2. Install server dependencies

	cd server
	npm install

3. Install client dependencies

	cd ../client
	npm install

## Environment variables
Create a `.env` file in the `server/` directory. Example variables:

```
OPENAI_API_KEY=your_api_key_here
# Optional: override base URL if using a provider other than OpenAI
OPENAI_BASE_URL=https://api.openai.com/v1
PORT=5000
```

Do not commit `.env` to version control.

## Running locally

1. Start the server

	cd server
	npm start

	The server listens on `PORT` (default 5000).

2. Start the client

	cd ../client
	npm run dev

	Vite will serve the frontend (default: http://localhost:5173/).

3. Use the app by visiting the Vite URL and pasting a note to summarize.

## Testing connectivity to the AI provider
The repository includes `server/test_openai.js` as a simple test script to verify provider connectivity and show raw provider errors. Run from the `server` directory:

```
node test_openai.js
```

If the provider responds with an error (for example `403 Key limit exceeded`), the script will print the error and status code. The backend now propagates provider error messages and status codes to the frontend to make debugging easier.

## Troubleshooting
- Vite startup error mentioning Node version or `crypto.hash`:
  - Ensure you are running Node.js 22.12+ (or Node 20.19+). Use `nvm` or `volta` to install and switch Node versions.

- API errors such as `403 Key limit exceeded`:
  - Check your provider account dashboard and usage quotas.
  - Rotate or replace the `OPENAI_API_KEY` if necessary.
  - If using an alternative provider, confirm the `OPENAI_BASE_URL` value in `.env` matches the provider documentation.

- Backend returns `Failed to generate summary`:
  - The backend is now updated to forward provider messages; inspect the returned error in the frontend UI or server logs to get the provider-specific message.

## Project structure

```
Note Summarizer/
├─ client/        # React + Vite app
│  ├─ src/
│  │  └─ App.jsx  # Main UI and summarization flow
│  └─ package.json
├─ server/        # Express backend + OpenAI client
│  ├─ server.js    # API endpoint: POST /summarize
│  ├─ test_openai.js
│  └─ package.json
└─ Readme.md
```

## Contributing
- Fork the repository and open a pull request for improvements or fixes.
- If you plan to handle sensitive data, make sure `.env` is excluded from commits and include clear instructions for secret management.

## License
This project uses the ISC license as specified in `server/package.json`.

---

If you want, I can also add a short CONTRIBUTING.md or an example `.env.example` file to the repository. Tell me which you prefer.

