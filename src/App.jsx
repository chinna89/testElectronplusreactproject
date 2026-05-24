import { useMemo, useState } from "react";

const getTimestamp = () => {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

export default function App() {
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      text: "Welcome. Ask me anything and I will echo your message.",
      time: getTimestamp()
    }
  ]);

  const canSend = useMemo(() => draft.trim().length > 0 && !busy, [draft, busy]);

  const send = async () => {
    const text = draft.trim();
    if (!text || busy) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      text,
      time: getTimestamp()
    };

    setMessages((prev) => [...prev, userMessage]);
    setDraft("");
    setBusy(true);

    try {
      const reply = await window.chatApi.sendMessage(text);
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "bot",
          text: reply,
          time: getTimestamp()
        }
      ]);
    } catch (_error) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "bot",
          text: "I could not process that message. Please try again.",
          time: getTimestamp()
        }
      ]);
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    send();
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <h1>Desktop Chat</h1>
        <span className="status-pill">{busy ? "Bot is typing" : "Ready"}</span>
      </header>

      <main className="chat-panel" role="log" aria-live="polite">
        {messages.map((message) => (
          <article key={message.id} className={`bubble bubble-${message.role}`}>
            <p>{message.text}</p>
            <time>{message.time}</time>
          </article>
        ))}
      </main>

      <form className="composer" onSubmit={onSubmit}>
        <input
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Type your message..."
          aria-label="Message input"
        />
        <button type="submit" disabled={!canSend}>
          Send
        </button>
      </form>
    </div>
  );
}
