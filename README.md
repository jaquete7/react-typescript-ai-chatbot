# 🧠 Chatbot with React + TypeScript + Vite

This is a responsive chatbot built with React, TypeScript, and Vite. It uses OpenRouter’s API (GPT-3.5-turbo) to generate responses and features a simple mobile-friendly UI with smooth toggling and error highlighting.

## 📸 Screenshot

![screenshot](chatbot-screenshot.png)

---

## 🚀 Features

- ✅ Asynchronous responses using OpenRouter API
- ✅ "Thinking..." placeholder before response
- ✅ Error handling with red text via `.error` class
- ✅ Responsive design (works perfectly on mobile)
- ✅ Uses Flexbox for layout
- ✅ Easily extendable component structure

## 🧱 Tech Stack

- React + TypeScript
- Vite
- Native CSS (with Flexbox)
- OpenRouter (GPT-3.5-turbo)

## ⚙️ Getting Started

```bash
npm install
npm run dev
```

📁 Project Structure

src/
├── components/
│ ├── ChatForm.tsx
│ ├── ChatMessage.tsx
│ └── ChatbotIcon.tsx
├── api.ts
├── App.tsx
├── main.tsx
├── index.css

🔐 API Setup
The API request in api.ts uses a fixed HTTP-Referer header for authentication:

"HTTP-Referer": "http://localhost:5173",
If you deploy this project (e.g., with Vercel), you must replace that line with the deployed domain:

"HTTP-Referer": "https://your-vercel-domain.vercel.app",

📱 Mobile Ready
The entire chatbot interface adapts to small screens using media queries.

On screens smaller than 520px, the popup becomes full screen.

Chat layout is handled with Flexbox and scrollable body.

📤 Deployment
You can deploy this project easily using Vercel for zero-config deployment, or GitHub Pages if preferred. Vercel is recommended for React + Vite projects.

⚠️ Don’t forget to update the HTTP-Referer before deploying.

🧪 Example Behavior
You type a message

"Thinking..." appears

If an error occurs, the bot's message turns red

Otherwise, the AI reply replaces the "Thinking..." message

📄 License
MIT

Built by Jaquete7
