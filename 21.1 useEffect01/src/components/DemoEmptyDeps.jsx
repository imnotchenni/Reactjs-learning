import { useEffect, useState } from "react";

export default function DemoEmptyDeps() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Bắt đầu fetch");
    fetch("https://fakestoreapi.com/products/1")
      .then((response) => response.json())
      .then((data) => console.log(data));
    console.log("chương trình đã chạy qua fetch");
  }, [count]);

  return (
    <>
      <h3>Có dependency là count</h3>
      <button onClick={() => setCount(count + 1)}>Tăng</button>
      <p>Giá trị: {count}</p>
      {console.log("Render lại giao diện")}
    </>
  );
}
