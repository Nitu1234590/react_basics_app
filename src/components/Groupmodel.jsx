import React, { useState, useRef, useEffect } from "react";

function GroupModal({ addGroup, setShowModal }) {
  const [groupName, setGroupName] = useState("");
  const modalRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setShowModal(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setShowModal]);

  return (
    <div className="modal-overlay">
      <div className="modal" ref={modalRef}>
        <h3>Create New Group</h3>
        <input
          type="text"
          placeholder="Enter group name"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
        />
        <button onClick={() => addGroup(groupName)}>Create</button>
      </div>
    </div>
  );
}

export default GroupModal;