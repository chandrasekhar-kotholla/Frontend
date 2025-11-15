import React from "react";

export default function TableResponse({ table = [] }) {
  if (!table || table.length === 0) return null;

  return (
    <div className="mt-2 border rounded overflow-hidden">
      <table className="w-full text-sm">
        <tbody>
          {table.map((row, i) => (
            <tr key={i} className="odd:bg-white even:bg-slate-50 dark:odd:bg-slate-800 dark:even:bg-slate-700">
              <td className="p-2 font-medium w-44">{row.key}</td>
              <td className="p-2">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
