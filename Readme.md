# 🤖 Local Ollama Chat Application with Dockerization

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

# 🐳 Docker Support

This project can be run inside a Docker container using a multi-stage Docker build. The React frontend is built into static files and served by the Express backend.

## Prerequisites

- Docker Desktop (Windows/macOS) or Docker Engine (Linux)
- Ollama installed and running on the host machine

Start Ollama:

```bash
ollama serve
```

Pull the required model:

```bash
ollama pull llama3.2
```

---

## Build the Docker Image

From the project root directory:

```bash
docker build -t chat-ollama .
```

---

## Run the Docker Container

### Windows / macOS

```bash
docker run -d \
--name chat-ollama \
-p 3000:3000 \
-e OLLAMA_URL=http://host.docker.internal:11434 \
chat-ollama
```

### Linux

```bash
docker run -d \
--name chat-ollama \
-p 3000:3000 \
--add-host=host.docker.internal:host-gateway \
-e OLLAMA_URL=http://host.docker.internal:11434 \
chat-ollama
```

---

## Access the Application

Open your browser and visit:

```
http://localhost:3000
```

The Express server serves the React application, and all chat requests are forwarded to the locally running Ollama server.

---

## Useful Docker Commands

### View Running Containers

```bash
docker ps
```

### View Container Logs

```bash
docker logs chat-ollama
```

### Stop the Container

```bash
docker stop chat-ollama
```

### Start the Container Again

```bash
docker start chat-ollama
```

### Remove the Container

```bash
docker rm -f chat-ollama
```

### Remove the Docker Image

```bash
docker rmi chat-ollama
```

---

## Docker Architecture

```
                   Browser
                      │
                      ▼
              localhost:3000
                      │
        +----------------------------+
        |   Docker Container         |
        |----------------------------|
        | Express.js Backend         |
        | React (Vite Build)         |
        +-------------+--------------+
                      │
                      │ HTTP
                      ▼
        host.docker.internal:11434
                      │
                      ▼
             Ollama (Llama 3.2)
```

---

## Notes

- The frontend is built using Vite and served by the Express backend.
- Ollama is **not** bundled inside the Docker image.
- Ensure the Ollama server is running before starting the Docker container.
- The backend communicates with Ollama using the `OLLAMA_URL` environment variable.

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
