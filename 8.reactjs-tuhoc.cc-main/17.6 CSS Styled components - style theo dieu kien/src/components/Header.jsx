import logo from "../assets/logo-tuhoc.png";
// import "./Header.css";
// import classes from "./Header.module.css";
import styled from "styled-components";

const StyleHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center; /* Căn giữa ngang */
  justify-content: center; /* Căn giữa dọc */
  height: 100vh; /* Chiếm hết chiều cao màn hình */
  text-align: center;

  & img {
    object-fit: contain;
    margin-bottom: 2rem;
    width: 20rem;
  }

  & h1 {
    font-size: 1.5rem;
    font-weight: 600;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: #902e0d;
    font-family: "Pacifico", cursive;
    margin: 0;
  }

  & p {
    color: #8b1717;
    margin: 0;
  }

  @media (min-width: 768px) {
    header h1 {
      font-size: 2.25rem;
    }
  }
`;

export default function Header() {
  return (
    <StyleHeader>
      <img src={logo} alt="A canvas" />
      <h1>CSS trong React</h1>
      <p>Tìm hiểu về css trong react cho người mới.</p>
    </StyleHeader>
  );
}
