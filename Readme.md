# 🤖 Local Ollama Chat Application

A modern chat application built with **React**, **Express.js**, and **Ollama** that allows users to interact with a locally running Large Language Model (LLM). The application features a clean chat interface, message history, loading indicators, and the ability to clear conversations.

---

## 📌 Features

* 💬 Chat with a locally running Ollama model
* 📝 Message history during the session
* ⏳ Loading indicator while the model generates a response
* 🗑️ Clear chat functionality
* 🎨 Clean and responsive user interface
* ⚡ Fast communication between frontend and backend
* 🔒 Runs completely on your local machine

---

## 🛠️ Tech Stack

### Frontend

* React
* Axios
* CSS

### Backend

* Node.js
* Express.js
* Axios
* CORS

### AI Model

* Ollama
* Llama 3.2 (or any Ollama-supported model)

---

## 📂 Project Structure

```
chat-ollama/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Chat.jsx
│   │   │   ├── Message.jsx
│   │   │   └── Loader.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── Chat.css
│   └── package.json
│
├── server/
│   ├── index.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Prerequisites

Before running the project, install:

* Node.js (v18 or later)
* Ollama

Download Ollama from:

https://ollama.com/download

---

## 📥 Install an Ollama Model

Pull a model locally:

```bash
ollama pull llama3.2
```

Verify that it is installed:

```bash
ollama list
```

---

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone http://github.com/chavanGaneshDatta/chat-ollama
cd chat-ollama
```

---

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

---

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

---

### 4. Start Ollama

Run:

```bash
ollama serve
```

If Ollama is already running, you can skip this step.

---

### 5. Start the Backend

```bash
npm start
```

or

```bash
node index.js
```

The backend will run on:

```
http://localhost:3000
```

---

### 6. Start the Frontend

```bash
cd ../client
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## 💡 How It Works

1. The user enters a prompt in the React application.
2. The frontend sends the prompt to the Express backend.
3. The backend forwards the request to the local Ollama API.
4. Ollama generates a response using the selected language model.
5. The backend returns the generated response to the frontend.
6. The frontend displays the response in the chat interface and stores it in the current session's message history.

---

## 📡 API Endpoint

### POST `/chat`

Request

```json
{
  "message": "Who are you?"
}
```

Response

```json
{
  "model": "llama3.2",
  "response": "I am an AI language model...",
  "done": true
}
```

## 📄 License

This project is intended for educational and learning purposes.
