import { useState } from "react";
import "./App.css";

function App() {
  const [greeting, setGreeting] = useState("Chào bạn!");

  function updateGreeting() {
    const now = new Date();
    const hour = now.getHours();

    if (hour >= 5 && hour < 12) {
      setGreeting("Chào buổi sáng!");
    } else if (hour >= 13 && hour <= 18) {
      setGreeting("Chào buổi chiều!");
    } else {
      setGreeting("Chào buổi tối!");
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{greeting}</h1>
      <button onClick={updateGreeting}>Cập nhật lời chào</button>
    </div>
  );
}

export default App;
