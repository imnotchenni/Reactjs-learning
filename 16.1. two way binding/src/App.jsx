import { useState } from "react";
import "./App.css";

function App() {
  // khai báo state để lưu giá trị
  const [playerName, setPlayerName] = useState("Player 1");
  // hàm xử lí khi người dùng nhập liệu
  const handleChange = (event) => {
    setPlayerName(event.target.value);
  };
  return (
    <>
      <h2>Nhập tên người chơi</h2>
      <input type="text" value={playerName} onChange={handleChange} />
      <p>Bạn đã nhập: {playerName}</p>
    </>
  );
}
export default App;
