import React from 'react'
import Card from '../Card/Card'
import "./Project.css"
import fd from "../../assets/Screenshot (63).png"
import cl from "../../assets/calculator.jpg"
import pm from "../../assets/Screenshot (62).png"
import td from "../../assets/todo.jpg"

const Project = () => {
  return (
    <div id="projects">
        <h1 id="para">My Projects</h1>
        <div className="slider">
              <Card title="Food Website." image={fd}/>
              <Card title="Calculator" image={cl} />
              <Card title="Paasop" image={pm}/>
              <Card title= "Todo" image={td}/>
              
        </div>
    </div>
  )
}

export default Project
