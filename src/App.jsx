import { useEffect, useState } from "react";
import NoteInput from "./components/NoteInput";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  function submitNote() {
    if (input.trim() === "") return;

    if (editingId !== null) {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === editingId ? { ...note, text: input } : note,
        ),
      );
      setEditingId(null);
    } else {
      const newNote = {
        id: Date.now(),
        text: input,
        pinned: false,
      };
      setNotes((prev) => [...prev, newNote]);
    }

    setInput("");
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  function editNote(note) {
    setEditingId(note.id);
    setInput(note.text);
  }

  function togglePin(id) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note,
      ),
    );
  }

  const sortedFilteredNotes = [...notes]
    .filter((note) => note.text.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.pinned - a.pinned);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="app-container">
      <div>
        <input
          placeholder="Search notes"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div>
        <NoteInput
          input={input}
          setInput={setInput}
          submitNote={submitNote}
          editingId={editingId}
        />
      </div>
      <div className="note-section">
        <NoteList
          notes={sortedFilteredNotes}
          deleteNote={deleteNote}
          editNote={editNote}
          togglePin={togglePin}
        />
      </div>
    </div>
  );
}

export default App;
