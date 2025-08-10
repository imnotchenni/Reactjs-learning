import { useState } from "react";
import "./App.css";

function App() {
  // khởi tạo state dưới dạng object để quản lí nhiều trường input
  const [user, setUser] = useState({
    fullName: "",
    email: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  return (
    <>
      {/* prettier-ignore */}
      <h2>Cập nhật thông tin cá nhân</h2>
      <label>
        Họ và tên
        <input
          type="text"
          name="fullName"
          value={user.fullName}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        Email
        <input
          type="text"
          name="email"
          value={user.email}
          onChange={handleChange}
        />
      </label>
      <h3>thông tin đã nhập</h3>
      <p>Họ và tên: {user.fullName} </p>
      <p>Email : {user.email}</p>
    </>
  );
}

export default App;
