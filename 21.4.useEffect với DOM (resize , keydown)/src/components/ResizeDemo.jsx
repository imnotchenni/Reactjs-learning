import { useEffect, useState } from "react";

export default function ResizeDemo() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    // Hàm xử lý khi resize
    const handleResize = () => {
      console.log("Window resized");
      setWidth(window.innerWidth);
    };

    // Gắn event listener
    window.addEventListener("resize", handleResize);

    // Cleanup: xóa event khi component unmount
    return () => {
      console.log("Cleanup resize event");
      window.removeEventListener("resize", handleResize);
    };
  }, []); // [] để chỉ gắn 1 lần khi mount

  return (
    <>
      <h3>Resize Demo</h3>
      <p>Chiều rộng màn hình: {width}px</p>
    </>
  );
}
