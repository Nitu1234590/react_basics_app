import React from "react";

function NoteItem({ note }) {
  const formatDate = (date) => {
    const d = new Date(date);
    return d.toLocaleString();
  };

  return (
    <div className="note">
      <p>{note.text}</p>
      <small>
        Created: {formatDate(note.createdAt)} <br />
        Updated: {formatDate(note.updatedAt)}
      </small>
    </div>
  );
}

export default NoteItem;