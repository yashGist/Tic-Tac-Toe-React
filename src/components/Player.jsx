import { useState } from "react";
export default function Player({ initialName, symbol }) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEdit, setIsEdit] = useState(false);
  function handleEditClick() {
    setIsEdit((editing) => !editing);
  }
  function handleChange(event) {
    setPlayerName(event.target.value);
  }
  let editPlayerName = <span className="player-name">{playerName}</span>;
  if (isEdit) {
    editPlayerName = (
      <input type="text" value={playerName} required onChange={handleChange} />
    );
  }
  return (
    <li>
      <span className="player">
        {editPlayerName}
        <span className="player-symbol">{symbol}</span>
        <button onClick={handleEditClick}>{isEdit ? "Save" : "Edit"}</button>
      </span>
    </li>
  );
}
