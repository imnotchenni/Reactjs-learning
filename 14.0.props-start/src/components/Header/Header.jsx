import logo from "../../assets/img/tải xuống.png";
function Header() {
  return (
    <>
      <header>
        <img src={logo} alt="Tự học" />
        <h1>ReactJS </h1>
        <p className="subtitle">Học React - học cách linh hoạt đầy sáng tạo </p>
      </header>
    </>
  );
}

export default Header;
