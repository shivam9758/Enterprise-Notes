import React, { useState } from "react";
import jsPDF from "jspdf";

const summarize = (text) =>
  text.split(".").slice(0, 2).join(".") + ".";

const md = (t) =>
  t
    .replace(/^# (.*)/gm, "<h3>$1</h3>")
    .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
    .replace(/\*(.*?)\*/g, "<i>$1</i>")
    .replace(/\n/g, "<br/>");

export default function Note({ note, setNotes }) {
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(note.text);
  const [summary, setSummary] = useState("");

  const exportPDF = () => {
    const pdf = new jsPDF();
    pdf.text(note.text, 10, 10);
    pdf.save("note.pdf");
  };

  return (
    <div className={`note-card ${note.pinned ? "pinned" : ""}`}>
      {edit ? (
        <>
          <textarea value={text} onChange={e => setText(e.target.value)} />
          <button
            onClick={() => {
              setNotes(prev =>
                prev.map(n =>
                  n.id === note.id
                    ? { ...n, text, updatedAt: new Date().toISOString() }
                    : n
                )
              );
              setEdit(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <div dangerouslySetInnerHTML={{ __html: md(note.text) }} />
          <small>🕒 {new Date(note.updatedAt).toLocaleString()}</small>

          {summary && <p className="summary">🤖 {summary}</p>}

          <div className="actions">
            <button onClick={() => setSummary(summarize(note.text))}>AI</button>
            <button onClick={exportPDF}>PDF</button>
            <button onClick={() => setEdit(true)}>✏️</button>
            <button
              onClick={() =>
                setNotes(prev => prev.filter(n => n.id !== note.id))
              }
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </div>
  );
}





