import React from 'react'
import "./Home.css"
import img from "../../assets/ritika image .jpeg"
import { TypeAnimation } from "react-type-animation"
const Home = () => {
  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1"> Hey, I'm </div>
          <div className="line2">Ritika</div>
          <div className="line3">
            <div className="line3">
              <TypeAnimation
                sequence={[
                  "WEB DEVELOPER", 2000,
                  "FRONTEND DEVELOPER", 2000,
                  "BACKEND DEVELOPER", 2000,
                  "FULL STACK DEVELOPER", 2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </div>
          </div>
          
          <a href="/RitikaResume.pdf" target="_blank"><button className='resume-bth'>Resume</button></a>
        </div>


      </div>
      <div className="righthome">
        <img src={img} alt="" />

      </div>
    </div>
  )
}

export default Home
