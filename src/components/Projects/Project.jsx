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
        <Card title="Food Website." image={fd} description="A responsive food ordering website built using React.js."
          github="https://github.com/Ritika-Developer02/Food-Delivery-Website-using-React.js"
          live="#" type="Project" />
        <Card title="Calculator" image={cl} description="A simple and responsive calculator built using HTML, CSS and JavaScript to perform basic arithmetic operations."
          github="https://github.com/Ritika-Developer02/Basic-Calculator"
          live="#" type="Project"/>
        <Card title="Paasop" image={pm} description="A responsive web application developed with React.js, focused on clean UI and smooth navigation."
          github="https://github.com/yourusername/paasop"
          live="#" type="Project" />
        <Card title="Todo" image={td} description="A task management application that allows users to add, edit, delete and manage daily tasks efficiently."
          github="https://github.com/yourusername/todo"
          live="#" type="Project"/>

      </div>
    </div>
  )
}

export default Project
