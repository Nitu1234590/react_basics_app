import React, { useState, useEffect } from "react";
import NoteItem from "./NoteItem";

function NotesArea({ group, groups, addNote }) {
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const updatedGroup = groups.find((g) => g.id === group.id);
    setNotes(updatedGroup?.notes || []);
  }, [group, groups]);

  const handleAdd = () => {
    if (!noteText.trim()) return;
    addNote(noteText);
    setNoteText("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div className="notes-area">
      <h2>{group.name}</h2>

      <div className="notes-list">
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} />
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Write a note..."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button
          className={noteText ? "send active" : "send"}
          onClick={handleAdd}
        >
          ➤
        </button>
      </div>
    </div>
  );
}

export default NotesArea;