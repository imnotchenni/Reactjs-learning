import { useState, useRef } from "react";

export default function Player() {
  const playerName = useRef();
  const [enterPlayerName, setEnterPlayerName] = useState(null);

  //   function handleChange(e) {
  //     setSubmitted(false);
  //     setEnterPlayerName(e.target.value);
  //   }

  function handleClick() {
    //setSubmitted(true);
    setEnterPlayerName(playerName.current.value);
  }

  return (
    <section>
      <h2>Welcome {enterPlayerName ?? ""}</h2>
      <div>
        <input type="text" ref={playerName} />
        <button onClick={handleClick}>Set Name</button>
      </div>
    </section>
  );
}
