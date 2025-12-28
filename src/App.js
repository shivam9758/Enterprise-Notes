import React, { useEffect, useState } from "react";
import Login from "./components/Login";
import NoteInput from "./components/NoteInput";
import NoteList from "./components/NoteList";
import "./components/styles.css";

const STORAGE = "enterprise_notes_v1";

export default function App() {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    const allNotes = JSON.parse(localStorage.getItem(STORAGE)) || [];
    const theme = localStorage.getItem("theme");

    if (u) {
      setUser(u);
      setNotes(allNotes.filter(n => n.user === u.email));
    }
    if (theme === "dark") setDark(true);
  }, []);

  useEffect(() => {
    if (!user) return;
    const allNotes = JSON.parse(localStorage.getItem(STORAGE)) || [];
    const others = allNotes.filter(n => n.user !== user.email);
    localStorage.setItem(STORAGE, JSON.stringify([...others, ...notes]));
  }, [notes, user]);

  const addNote = (text) => {
    if (!text.trim()) return;
    setNotes(prev => [
      {
        id: Date.now(),
        text,
        pinned: false,
        updatedAt: new Date().toISOString(),
        user: user.email
      },
      ...prev
    ]);
  };

  if (!user) return <Login setUser={setUser} />;

  const filtered = notes.filter(n =>
    n.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={dark ? "app dark" : "app"}>
      <header className="header">
        <h1>🏢 Enterprise Notes</h1>
        <div>
          <button onClick={() => setDark(!dark)}>{dark ? "☀️" : "🌙"}</button>
          <button
            className="danger"
            onClick={() => {
              localStorage.removeItem("user");
              setUser(null);
            }}
          >
            Logout
          </button>
        </div>
      </header>

      <input
        className="search"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <NoteInput addNote={addNote} />
      <NoteList notes={filtered} setNotes={setNotes} />
    </div>
  );
}




