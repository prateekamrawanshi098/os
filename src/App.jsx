import React, { useState } from "react";
import "./app.scss";
import Doc from "./components/Doc.jsx";
import Nav from "./components/Nav.jsx";
import Github from "./components/Github.jsx";
import Note from "./windows/Note.jsx";
import Resume from "./windows/Resume.jsx";
import Spotify from "./windows/Spotify.jsx";
import CLI from "./windows/CLI.jsx";

const App = () => {
  const [windowState, setwindowState] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false,
  });

  return (
    <div style={{ height: "100%" }}>
      <main>
        <Nav />
        {windowState.github && (
          <Github windowName="github" setwindowState={setwindowState} />
        )}
        {windowState.note && (
          <Note windowName="note" setwindowState={setwindowState} />
        )}
        {windowState.spotify && (
          <Spotify windowName="spotify" setwindowState={setwindowState} />
        )}
        {windowState.cli && (
          <CLI windowName="cli" setwindowState={setwindowState} />
        )}
        {windowState.resume && (
          <Resume windowName="resume" setwindowState={setwindowState} />
        )}
        <Doc windowState={windowState} setwindowState={setwindowState} />
      </main>
    </div>
  );
};

export default App;
