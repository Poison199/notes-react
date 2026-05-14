import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote, editNote, togglePin }) {
  return (
    <ul>
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          editNote={editNote}
          togglePin={togglePin}
        />
      ))}
    </ul>
  );
}

export default NoteList;
