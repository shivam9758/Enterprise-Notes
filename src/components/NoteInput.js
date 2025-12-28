import React, { useState, useRef } from "react";

function NoteInput({ addNote }) {
  const [text, setText] = useState("");
  const ref = useRef();

  const submit = () => {
    addNote(text);
    setText("");
    ref.current.focus();
  };

  return (
    <div className="input-box">
      <textarea
        ref={ref}
        placeholder="Write note (Markdown supported)"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="input-footer">
        <span>{text.length} chars</span>
        <button onClick={submit}>Add</button>
      </div>
    </div>
  );
}

export default NoteInput;



