import { useState, useRef } from "react";

export default function Player() {
  const playerName = useRef();

  const [enteredPlayerName, setEnteredPlayerName] = useState(null);

  function handleClick() {
    if (!playerName.current.value) {
      setEnteredPlayerName(null);
    } else {
      setEnteredPlayerName(playerName.current.value);
    }
    playerName.current.value = "";
  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName ?? "Unknown Entity"}</h2>
      <p>
        <input ref={playerName} type="text" name="playerName" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
