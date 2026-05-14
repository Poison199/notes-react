function NoteItem({ note, deleteNote, editNote, togglePin }) {
  return (
    <li className={`note-card ${note.pinned ? "pinned" : ""}`}>
      <div className="note-text">{note.text}</div>
      <div className="note-actions">
        <button onClick={() => deleteNote(note.id)}>Delete</button>
        <button onClick={() => editNote(note)}>Edit</button>
        <button onClick={() => togglePin(note.id)}>
          {note.pinned ? "Unpin⭐" : "Pin⭐"}
        </button>
      </div>
    </li>
  );
}

export default NoteItem;
