import React from 'react'
import MacWindows from './MacWindows'
import "../resume.scss"
const Resume = ({ setwindowState, windowName }) => {
  return (
      <MacWindows setwindowState={setwindowState} windowName={windowName}>
          <div className="resume-window">
              <iframe src="./resume.pdf" frameborder="0"></iframe>
          </div>
    </MacWindows>
  )
}

export default Resume
