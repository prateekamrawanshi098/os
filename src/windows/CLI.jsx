import React from "react";
import MacWindows from "./MacWindows";
import Terminal from "react-console-emulator";
import "../cli.scss"

const CLI = ({ setwindowState, windowName }) => {
  const commands = {
    echo: {
      description: "Echo a passed string.",
      usage: "echo <string>",
      fn: (...args) => args.join(" "),
    },
    about: {
      description: "Show a short introduction.",
      usage: "about",
      fn: () =>
        "Frontend-focused developer building interactive web experiences with React and modern UI tooling.",
    },
    skills: {
      description: "List core skills.",
      usage: "skills",
      fn: () =>
        "React, JavaScript, TypeScript, SCSS, Node.js, responsive design, animations, and UI engineering.",
    },
    projects: {
      description: "Show sample project areas.",
      usage: "projects",
      fn: () =>
        "Portfolio OS UI, animated landing pages, dashboard interfaces, reusable component systems.",
    },
    contact: {
      description: "Show contact placeholders.",
      usage: "contact",
      fn: () =>
        "Email: hello@example.com | GitHub: github.com/username | LinkedIn: linkedin.com/in/username",
    },
    date: {
      description: "Show the current local date and time.",
      usage: "date",
      fn: () => new Date().toLocaleString(),
    },
    whoami: {
      description: "Show the current terminal user.",
      usage: "whoami",
      fn: () => "prateekamrawanshi",
    },
  };

  return (
    <MacWindows
      setwindowState={setwindowState}
      windowName={windowName}
      minWidth={280}
      minHeight={220}
      defaultSize={{ x: 92, y: 120, width: 420, height: 260 }}
    >
      <div className="cli-window">
        <Terminal
          commands={commands}
          className="cli-terminal"
          contentClassName="cli-terminal-content"
          welcomeMessage={[
            "Welcome to Prateek's portfolio terminal.",
            "Type 'help' to see available commands.",
            "Try: about, skills, projects, contact, whoami, date, echo hello",
          ]}
          style={{
            height: "100%",
            minHeight: 0,
            maxHeight: "100%",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
          contentStyle={{
            flex: 1,
            minHeight: 0,
            height: "auto",
            overflowY: "scroll",
          }}
          inputAreaStyle={{
            flexShrink: 0,
          }}
          promptLabel={"prateekamrawanshi~$"}
          promptLabelStyle={{ color: "green" }}
        />
      </div>
    </MacWindows>
  );
};

export default CLI;
