import React from "react";
import { useSelector } from "react-redux";
import Profile from "./components/Profile";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import SocialMedia from "./components/SocialMedia";
import FinalResume from "./components/FinalResume";

const App = () => {
  const step = useSelector((state) => state.step);

  const renderSection = () => {
    switch (step) {
      case 1:
        return <Profile />;
      case 2:
        return <Education />;
      case 3:
        return <Skills />;
      case 4:
        return <Projects />;
      case 5:
        return <SocialMedia />;
      case 6:
        return <FinalResume />;
      default:
        return <Profile />;
    }
  };

  return (
    <div className="App">
      <h1>Resume Generator</h1>
      {renderSection()}
    </div>
  );
};

export default App;
