import { useState } from "react";
export default function Player({ initialName, symbol, isActive }) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(initialName);
  function handlePlayerNameOnChange(event) {
    setPlayerName(event.target.value);
  }
  function handleEditClick() {
    setIsEditing((prev) => !prev);
  }
  let editedPlayerName = <span className="player-name">{playerName}</span>;
  if (isEditing) {
    editedPlayerName = (
      <input
        className="player-name"
        value={playerName}
        onChange={handlePlayerNameOnChange}
      ></input>
    );
  }
  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {editedPlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
