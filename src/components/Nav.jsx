import React from 'react'
import "../nav.scss"
import DateTime from './DateTime';

const Nav = () => {
    return (
      <nav>
        <div className="left">
          <div className="apple-icon">
            <img src="/navbar-icons/apple.svg" alt="" />
          </div>

          <div className="nav-itme">
            <p>Prateek Amrawanshi</p>
          </div>
          <div className="nav-itme">
            <p>File</p>
          </div>
          <div className="nav-itme">
            <p>Terminal</p>
          </div>
          <div className="nav-itme">
            <p>Window</p>
          </div>
        </div>
            <div className="right">
                <div className="nav-icon">
                    <img src="/navbar-icons/wifi.svg" alt="" />
                </div>

                <DateTime />
        </div>
      </nav>
    );
}

export default Nav