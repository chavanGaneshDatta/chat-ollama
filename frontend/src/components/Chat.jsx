import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Loader from "./Loader";
import Message from "./Message";

function Chat() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([]);

  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",   
    });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    const userMessage = {
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/chat", {
        message: text,
      });

      const botMessage = {
        role: "assistant",
        content: res.data.response,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Error contacting Ollama",
        },
      ]);
    }

    setLoading(false);
    setText("");
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="container">

    <div className="header">
        <h1>🤖 Ollama Chat</h1>

        <button
            className="clear-btn"
            onClick={clearChat}
        >
            Clear Chat
        </button>
    </div>

    <div className="chat">

        {messages.map((msg, i) => (
            <Message key={i} message={msg} />
        ))}

        {loading && <Loader />}

        <div ref={bottomRef}></div>

    </div>

    <form
        className="input-area"
        onSubmit={sendMessage}
    >
        <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ask anything..."
        />

        <button
            className="send-btn"
            disabled={loading}
        >
            Send
        </button>

    </form>

</div>
  );
}

export default Chat;