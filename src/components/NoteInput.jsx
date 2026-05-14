function NoteInput({ input, setInput, submitNote, editingId }) {
  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Write your text here"
      ></input>
      {editingId !== null ? (
        <button onClick={() => submitNote()}>Save</button>
      ) : (
        <button onClick={() => submitNote()}>Add</button>
      )}
    </div>
  );
}

export default NoteInput;
