import "./App.css";
import Header from "./components/Header/Header";
import { EXAMPLES } from "./data.js";
import TabButton from "./components/TabButton";
import Section from "./components/Section.jsx";
import Tabs from "./components/MainContent/Tabs.jsx";
import MainContents from "./components/MainContent/MainContents.jsx";
import Examples from "./components/MainContent/Examples.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
        {/* Section 1: Khái niệm */}
        <MainContents />

        {/* Section 2: Ví dụ */}
        <Examples />
      </main>
    </>
  );
}

export default App;
