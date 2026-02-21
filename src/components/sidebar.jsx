import React from "react";

function Sidebar({ groups, setSelectedGroup, setShowModal, selectedGroup }) {
  const getInitials = (name) => {
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="sidebar">
      <h2>My Groups</h2>

      {groups.map((group) => (
        <div
          key={group.id}
          className={`group-item ${
            selectedGroup?.id === group.id ? "active" : ""
          }`}
          onClick={() => setSelectedGroup(group)}
        >
          <div className="avatar">{getInitials(group.name)}</div>
          <span>{group.name}</span>
        </div>
      ))}

      <button className="create-btn" onClick={() => setShowModal(true)}>
        + Create Group
      </button>
    </div>
  );
}

export default Sidebar;