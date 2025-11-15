import React, { useState } from "react";

export default function AnswerFeedback() {
  const [feedback, setFeedback] = useState(null);

  return (
    <div className="mt-2 flex gap-2">
      <button
        onClick={() => setFeedback("like")}
        className={`px-3 py-1 rounded ${feedback === "like" ? "bg-green-500 text-white" : "bg-slate-200"}`}
      >
        👍
      </button>
      <button
        onClick={() => setFeedback("dislike")}
        className={`px-3 py-1 rounded ${feedback === "dislike" ? "bg-red-500 text-white" : "bg-slate-200"}`}
      >
        👎
      </button>
    </div>
  );
}
