import Nibedita from './Nibedita';
import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import GroupModal from "./components/GroupModal";
import NotesArea from "./components/NotesArea";
import "./styles.css";

function App() {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const storedGroups = JSON.parse(localStorage.getItem("groups")) || [];
    setGroups(storedGroups);
  }, []);

  // Save groups to localStorage
  useEffect(() => {
    localStorage.setItem("groups", JSON.stringify(groups));
  }, [groups]);

  const addGroup = (groupName) => {
    if (groupName.trim().length < 2) {
      alert("Group name must be at least 2 characters");
      return;
    }

    const duplicate = groups.find(
      (g) => g.name.toLowerCase() === groupName.toLowerCase()
    );

    if (duplicate) {
      alert("Duplicate group not allowed");
      return;
    }

    const newGroup = {
      id: Date.now(),
      name: groupName,
      notes: [],
    };

    setGroups([...groups, newGroup]);
    setShowModal(false);
  };

  const addNote = (text) => {
    const updatedGroups = groups.map((group) => {
      if (group.id === selectedGroup.id) {
        const newNote = {
          id: Date.now(),
          text,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        return {
          ...group,
          notes: [...group.notes, newNote],
        };
      }
      return group;
    });

    setGroups(updatedGroups);
  };

  return (
    <div className="app">
      <Sidebar
        groups={groups}
        setSelectedGroup={setSelectedGroup}
        setShowModal={setShowModal}
        selectedGroup={selectedGroup}
      />

      {selectedGroup && (
        <NotesArea
          group={selectedGroup}
          groups={groups}
          addNote={addNote}
        />
      )}

      {showModal && (
        <GroupModal
          addGroup={addGroup}
          setShowModal={setShowModal}
        />
      )}
    </div>
  );
}

export default App;
