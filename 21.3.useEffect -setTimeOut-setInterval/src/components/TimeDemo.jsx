import { useEffect, useState } from "react";

export default function TimeDemo() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Effect chạy: tạo interval");
    const setTimeOutId = setTimeout(() => {
      console.log("setTimeOut được gọi");
      setCount((prev) => prev + 1);
    }, 1000);

    // cleanup function
    return () => {
      console.log("Cleanup: xóa TimeOut");
      clearInterval(setTimeOutId);
    };
  }, []); // [] để chỉ chạy 1 lần khi component mount
  //   useEffect(() => {
  //     console.log("Effect chạy: tạo interval");
  //     const intervalId = setInterval(() => {
  //       console.log("setInterval được gọi");
  //       setCount((prev) => prev + 1);
  //     }, 1000);

  //     // cleanup function
  //     return () => {
  //       console.log("Cleanup: xóa interval");
  //       clearInterval(intervalId);
  //     };
  //   }, []); // [] để chỉ chạy 1 lần khi component mount

  return (
    <>
      <h3>Component, thẻ thử</h3>
      <p>Đếm: {count}</p>
    </>
  );
}
