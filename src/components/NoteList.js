import Note from "./Note";

export default function NoteList({ notes, setNotes }) {
  const pinned = notes.filter(n => n.pinned);
  const others = notes.filter(n => !n.pinned);

  return (
    <>
      {pinned.length > 0 && <h3>📌 Pinned</h3>}
      <div className="note-list">
        {pinned.map(n => (
          <Note key={n.id} note={n} setNotes={setNotes} />
        ))}
      </div>

      <h3>🗂 Notes</h3>
      <div className="note-list">
        {others.map(n => (
          <Note key={n.id} note={n} setNotes={setNotes} />
        ))}
      </div>
    </>
  );
}



