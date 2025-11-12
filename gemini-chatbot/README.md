# Gemini Chatbot MVP

A minimal, visually appealing chatbot web app powered by Google Gemini API.

## Features

- Clean, modern UI with glassmorphism design
- Smooth animations using Framer Motion
- Real-time chat with Gemini AI
- Persistent chat history (localStorage)
- Responsive design with Tailwind CSS

## Setup

1. Install dependencies:
```bash
npm install
```

2. Get your Gemini API key:
   - Visit https://makersuite.google.com/app/apikey
   - Create a new API key

3. Add your API key to `.env.local`:
```
NEXT_PUBLIC_GEMINI_API_KEY=your_actual_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- Next.js 14
- React
- Tailwind CSS
- Framer Motion
- Google Gemini API

## Project Structure

```
/app
  page.tsx          # Main page
  globals.css       # Global styles
/components
  ChatWindow.jsx    # Chat UI logic
  ChatMessage.jsx   # Individual message component
/lib
  gemini.js         # Gemini API integration
```
