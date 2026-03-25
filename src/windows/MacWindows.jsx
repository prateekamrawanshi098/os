import React from "react";
import { Rnd } from "react-rnd";
import "../windows.scss"

const MacWindows = ({
  children,
  defaultSize = { x: 24, y: 72, width: "min(68vw, 620px)", height: "min(48dvh, 420px)" },
  minWidth = 220,
  minHeight = 200,
  setwindowState,
  windowName,
}) => {
  return (
    <Rnd
      bounds="parent"
      dragHandleClassName="window-nav"
      minWidth={minWidth}
      minHeight={minHeight}
      default={defaultSize}
    >
          <div className="windows">
              <div className="nav window-nav">
                  <div className="dots">
            <div
              onClick={() => {
                if (setwindowState && windowName) {
                  setwindowState((state) => ({ ...state, [windowName]: false }));
                }
              }}
              className="dot red"></div>
                      <div className="dot yellow"></div>
                      <div className="dot green"></div>
                  </div>
                  <div className="title"><p>prateek -asz</p></div>
              </div>
              <div className="main-content">
                  {children}
              </div>
      </div>
      
    </Rnd>
  );
};

export default MacWindows;
