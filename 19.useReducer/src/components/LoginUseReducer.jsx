import { useReducer } from "react";

// State ban đầu
const initState = false;

// Các action type
const LOGIN = "login";
const LOGOUT = "logout";

// Hàm reducer
function reducerLogin(state, action) {
  switch (action.type) {
    case LOGIN:
      return true; // trạng thái đã đăng nhập
    case LOGOUT:
      return false; // trạng thái đã đăng xuất
    default:
      throw new Error("Action không hợp lệ");
  }
}

export default function LoginUseReducer() {
  const [isLoggedIn, dispatch] = useReducer(reducerLogin, initState);

  return (
    <div>
      <h2>{isLoggedIn ? "Chào mừng xxx" : "Bạn chưa đăng nhập"}</h2>

      <button onClick={() => dispatch({ type: LOGIN })}>Đăng nhập</button>
      <button onClick={() => dispatch({ type: LOGOUT })}>Đăng xuất</button>
    </div>
  );
}
