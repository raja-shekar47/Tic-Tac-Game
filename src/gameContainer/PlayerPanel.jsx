import React, { useState } from "react";
import Input from "../components/Input";
 
const PlayerPanel = ({ name, setName, isActive, playerNameChange }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleToggleEdit = () => {
    setIsEditing((prev) => !prev);
    playerNameChange(name);
  };

  const handleChange = (e) => setName(e.target.value);

  return (
    <div
      className={`flex items-center gap-6 p-4 ${
        isActive ? "active-player" : " "
      }`}
    >
      <div className="flex flex-col gap-2 p-1">
        {isEditing ? (
          <>
            <Input value={name} onChange={handleChange} />
          </>
        ) : (
          <>
            <span className="text-lg font-medium">{name}</span>
          </>
        )}
      </div>

      <button
        className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium  
        hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-sm"
        onClick={handleToggleEdit}
      >
        {isEditing ? "Save" : "Edit"}
      </button>
    </div>
  );
};

export default PlayerPanel;
