import React, { useEffect, useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atelierDuneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import MacWindows from "./MacWindows";
import "../note.scss";

const Note = ({ windowName, setwindowState }) => {
  const [markdown, setMarkdown] = useState(null);

  useEffect(() => {
    fetch("/note.txt")
      .then((res) => res.text())
      .then((text) => setMarkdown(text));
  }, []);

  return (
    <MacWindows
      windowName={windowName}
      setwindowState={setwindowState}
      minWidth={260}
      minHeight={220}
      defaultSize={{ x: 56, y: 96, width: 340, height: 260 }}
    >
      <div className="note-window">
        {markdown ? (
          <SyntaxHighlighter
            language="typescript"
            style={atelierDuneDark}
            wrapLongLines={true}
            customStyle={{
              margin: 0,
              background: "transparent",
              overflow: "hidden",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
            codeTagProps={{
              style: {
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              },
            }}
          >
            {markdown}
          </SyntaxHighlighter>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </MacWindows>
  );
};

export default Note;
