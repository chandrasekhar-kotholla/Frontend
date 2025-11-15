import React, { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  function submit() {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  }

  return (
    <div className="flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
        placeholder="Type a message..."
        className="flex-1 p-2 rounded border"
      />
      <button onClick={submit} className="px-4 py-2 rounded bg-blue-600 text-white">Send</button>
    </div>
  );
}
