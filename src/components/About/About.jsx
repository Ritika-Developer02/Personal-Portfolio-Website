import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import front from "../../assets/frontend DEV.jpg"
import js from "../../assets/js.jpg"
import py from "../../assets/py.jpg"
const About = () => {
  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li>
                <span>Name</span> :Ritika
              </li>
              <li>
                <span>Age</span> :20 years
              </li>
              <li>
                <span>Gender</span> :Female
              </li>
              <li>
                <span>Language</span> :Hindi, English
              </li>
            </ul>
          </div>
          <div className="education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>Degree</span> :B.tech
              </li>
              <li>
                <span>Branch</span> :Computer Science & Engineering
              </li>
              <li>
                <span>College Name</span> :S.D. College of engineering and technology
              </li>
              <li>
                <span>University</span> :Dr. A.P.J. Abdul Kalam Technical University
              </li>
            </ul>
          </div>
          <div className="skills">
            <h1>Technical Skills</h1>
            <ul>
              <li>
                React.js
              </li>
              <li>
                Java Script
              </li>
              <li>
                CSS,Tailwind CSS
              </li>
              <li>
                Html5, Git/GitHub
              </li>
            </ul>
          </div>
        </div>

      </div>
      <div className="rightabout">
        <Card title="Frontend Dev." image={front} type="Skill"/>
        <Card title="JavaScript" image={js} type="Skill"/>
        <Card title="Python" image = {py} type="Skill"/>
      </div>
    </div>
  )
}

export default About
