import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatInput from "./components/ChatInput";
import TableResponse from "./components/TableResponse";
import AnswerFeedback from "./components/AnswerFeedback";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(1);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetch("/sessions")
      .then((r) => r.json())
      .then((data) => {
        setSessions(data);
        if (data[0]) setActiveSessionId(data[0].id);
      });
  }, []);

  useEffect(() => {
    if (!activeSessionId) return;
    fetch(`/sessions/${activeSessionId}/messages`)
      .then((r) => r.json())
      .then((msgs) => setMessages(msgs));
  }, [activeSessionId]);

  async function sendMessage(text) {
    if (!text) return;
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: activeSessionId, message: text })
    });
    const data = await res.json();
    // Append locally to show optimistic UI (server already appends too)
    setMessages((m) => [
      ...m,
      { id: Date.now(), role: "user", text },
      { id: Date.now() + 1, role: "bot", text: data.answer, structured: data.table }
    ]);
  }

  return (
    <div className="flex h-screen text-slate-900 dark:text-slate-100">
      <Sidebar
        sessions={sessions}
        activeId={activeSessionId}
        onSelect={(id) => setActiveSessionId(id)}
      />

      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between p-4 border-b">
          <h1 className="text-xl font-semibold">LumiChat (Assignment)</h1>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4">
          {messages.length === 0 && (
            <div className="text-center text-slate-500 mt-10">
              No messages yet — send the first message!
            </div>
          )}
          {messages.map((m) => (
            <div key={m.id} className="mb-6">
              <div className={`p-3 rounded-lg inline-block ${m.role === "user" ? "bg-blue-100 dark:bg-blue-800" : "bg-slate-100 dark:bg-slate-700"}`}>
                <div className="text-sm">{m.text}</div>
              </div>

              {m.structured && <TableResponse table={m.structured} />}

              {m.role === "bot" && <AnswerFeedback />}
            </div>
          ))}
        </main>

        <footer className="border-t p-4">
          <ChatInput onSend={sendMessage} />
        </footer>
      </div>
    </div>
  );
}
