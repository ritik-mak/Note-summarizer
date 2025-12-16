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
```
	cd server
	npm start
```
	The server listens on `PORT` (default 5000).

2. Start the client
```
	cd ../client
	npm run dev
```
	Vite will serve the frontend (default: http://localhost:5173/).

3. Use the app by visiting the Vite URL and pasting a note to summarize.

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
