# Lumen AI

Lumen AI is a full-screen chatbot built with React and Express. It sends chat messages to OpenRouter and displays the assistant's Markdown replies in a clean, responsive interface.

## Visuals
<img width="1918" height="967" alt="Screenshot 2026-12-26 120011" src="https://github.com/user-attachments/assets/d7af5e15-3489-4d76-843a-830d28303d87" />


## Features

- Full-screen chat layout for desktop and mobile
- Light and dark themes, with the selected theme saved in the browser
- Markdown formatting for assistant responses, including headings, lists, quotes, and code blocks
- New chat control
- OpenRouter API key kept on the server

## Requirements

- Node.js 20.19 or newer (or 22.12 or newer), as required by the installed Vite version
- An OpenRouter API key

The server currently requests the `openrouter/free` model route. Model availability and usage limits depend on OpenRouter.

## Setup

Clone the repository, then install dependencies in both folders:

```bash
cd server
npm install
cd ../client
npm install
```

Create `server/.env` with your OpenRouter key:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

Optionally create `client/.env` to set the API endpoint. The default already points to the local server:

```env
VITE_API_URL=http://localhost:5000/api/chat
```

Keep real `.env` files and API keys private. The repository's `.gitignore` excludes environment files.

## Run locally

Start the backend in one terminal:

```bash
cd server
node server.js
```

Start the Vite development server in another terminal:

```bash
cd client
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Project structure

```text
client/   React and Vite chat interface
server/   Express API that sends requests to OpenRouter
```

## Production build

Build the client with:

```bash
cd client
npm run build
```

Deploy the client and server separately or together with a hosting setup of your choice. Set `OPENROUTER_API_KEY` as a private server environment variable, and configure `CLIENT_URL` and `VITE_API_URL` for your deployed domains.
