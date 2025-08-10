import { useState } from "react";

//bài tập 03 khoá học react js tại https://tuhoc.cc
export default function App() {
  const [isActive, setActive] = useState(false);

  const handleToggle = () => {
    setActive(!isActive);
  };
  return (
    <div className="container">
      <p>Click vào em!</p>
      <button onClick={handleToggle} className={isActive ? "active" : ""}>
        Toggle btn
      </button>
    </div>
  );
}
