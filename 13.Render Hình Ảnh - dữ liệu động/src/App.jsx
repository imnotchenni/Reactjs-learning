import "./App.css";
import { useState, useEffect } from "react";
import demoPic from "./assets/img/tải xuống.png";

// let today = new Date().toLocaleDateString();
// let time = new Date().toLocaleTimeString();

const wellCome = [
  "Chào mừng bạn đến với thế giới React",
  "Rất vui được gặp bạn",
  "Chúng ta sẽ học những kiến thức thú vị nha",
];

const name = "Nam";
let isLogin = true;
let person = {
  name: "Lan",
  age: 18,
};
function DynamicValue() {
  return (
    <>
      <h2>Chào {name}</h2>
      {/* có thể chèn đc biểu thức (expression) */}
      <p>Kết quả: {1 + 2 * 5}</p>
      {/* Không chèn đc câu lệnh (statement) */}

      {/* <p>{if(true) {"đúng rồi"}}</p> */}
      {/* không hỗ trợ if-else nhưng dùng toán tử 3 ngôi  */}
      <p>{isLogin ? "Bạn đã đăng nhập" : "đã đăng nhập"}</p>

      {/* chèn thuộc tính đối tượng */}
      <p>
        Tên : {person.name} , Tuổi : {person.age}
      </p>

      {/* chèn hình ảnh  */}
      <img src={demoPic} alt="" />
    </>
  );
}

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  const [wellComeMessage] = useState(() => {
    const randomIndex = Math.floor(Math.random() * wellCome.length);
    return wellCome[randomIndex];
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <>
      <h1>{wellComeMessage}</h1>
      <p>
        Hôm nay là <strong>{currentTime.toLocaleDateString()}</strong>Thời gian
        hiện tại là {""} <strong>{currentTime.toLocaleTimeString()}</strong>
      </p>
      <DynamicValue />
    </>
  );
}

export default App;
