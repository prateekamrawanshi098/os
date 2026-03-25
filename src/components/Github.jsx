import React from "react";
import MacWindows from "../windows/MacWindows";
import githubdata from "../../src/assets/github.json"
import "../github.scss"

const GitCard = ({ data = { id: 1, image: "", title: "", description: "", tags: [], repoLink: "", demoLink: "" } }) => {
    return <div className="card">
        <img src={data.image} alt="" />
        <h1>{data.title}</h1>
        <p className="desc">{data.description}</p>
        
        <div className="tags">
            {
                data.tags.map(tag => <p className="tag">{ tag}</p>)
            }
        </div>

        <div className="url">
            <a href={data.repoLink}>Repository</a>
            <a href={data.demoLink}>DemoLonk</a>
        </div>
    </div>
}


const Github = ({ setwindowState, windowName }) => {
  return(
    <MacWindows setwindowState={setwindowState} windowName={windowName}
      minWidth={180}
      minHeight={140}
      defaultSize={{ x: 24, y: 72, width: 220, height: 170 }}
    >
          <div className="cards">
              {githubdata.map(project => {
                  return <GitCard data={ project} />
            })}
      </div>
        </MacWindows>
  )
};

export default Github;
