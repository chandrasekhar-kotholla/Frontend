import React, { useState } from "react";

export default function Sidebar({ sessions, activeId, onSelect }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`flex-shrink-0 p-3 border-r transition-all ${collapsed ? "w-16" : "w-64"}`}>
      <div className="flex items-center justify-between mb-4">
        {!collapsed && <h2 className="text-lg font-semibold">Chats</h2>}
        <button onClick={() => setCollapsed(!collapsed)} className="px-2 py-1 text-sm bg-slate-200 rounded">
          {collapsed ? "→" : "←"}
        </button>
      </div>

      <div className="space-y-2">
        {sessions.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={`w-full text-left p-2 rounded ${s.id === activeId ? "bg-blue-500 text-white" : "bg-transparent"}`}
          >
            {!collapsed ? s.title : s.title.slice(0,1)}
          </button>
        ))}
      </div>
    </aside>
  );
}
