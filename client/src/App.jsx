import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/chat";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("lumen-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("lumen-theme", theme);
    } catch {
      // The theme still works for this session when storage is unavailable.
    }
  }, [theme]);

  // Auto-scroll to the newest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    inputRef.current.focus(); // clicking Send moves focus to the button

    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const updatedMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(updatedMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to get AI response");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([
      { role: "assistant", content: "Chat cleared. Ask me anything!" },
    ]);
    setError("");
    inputRef.current.focus();
  };

  return (
    <div className="chat-wrapper" data-theme={theme}>
      <header className="chat-header">
        <div className="header-title">
          <span className="status-dot" />
          <h1>Lumen AI</h1>
        </div>
        <div className="header-actions">
        <button
          type="button"
          onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}
          className="theme-btn"
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          aria-pressed={theme === "dark"}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
        <button
          type="button"
          onClick={handleClear}
          disabled={loading}
          className="clear-btn"
        >
          New chat
        </button>
        </div>
      </header>

      <main className="chat-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message-row ${msg.role === "user" ? "user-row" : "bot-row"}`}
          >
            <div className={`message-bubble ${msg.role}`}>
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}

        {loading && (
          <div className="message-row bot-row">
            <div className="message-bubble assistant typing">Thinking...</div>
          </div>
        )}

        {error && <div className="error-banner">Error: {error}</div>}

        <div ref={bottomRef} />
      </main>

      <form onSubmit={handleSend} className="chat-input-form">
        <input
          ref={inputRef}
          autoFocus
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Lumen anything"
          aria-label="Message"
          className="chat-input"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="send-btn"
        >
          Send
        </button>
      </form>
    </div>
  );
}
