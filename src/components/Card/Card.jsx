/*import React from 'react'
import "./Card1.css"
import front from "../../assets/frontend DEV.jpg"
const Card = ({ title, image, description, github, live, type }) => {
  return (
    <div className="card">
  <h2>{title}</h2>

  <div className="hovercard">
    <img src={image} alt={title} />

    <div className="overlay">
      <p className="description">{description}</p>

      <div className="project-btns">
        <a href={github} target="_blank" rel="noreferrer">
          <button>GitHub</button>
        </a>

        <a href={live} target="_blank" rel="noreferrer">
          <button>Live Demo</button>
        </a>
      </div>
    </div>
  </div>
</div>
  <div className="card">
    <h2>{title}</h2>

    <div className="hovercard">
      <img src={image} alt={title} />
    </div>

    <p className="description">{description}</p>

    <div className="project-btns">
      <a href={github} target="_blank" rel="noreferrer">
        <button>GitHub</button>
      </a>

      <a href={live} target="_blank" rel="noreferrer">
        <button>Live Demo</button>
      </a>
    </div>
  </div>
);
   /* <div>
      <div className="card">
        <h1>{title}</h1>
        <div className="hovercard">
            <img src={image} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Card*/
import React from "react";
import "./Card1.css";

const Card = ({ title, image, description, github, live, type }) => {
  return (
    <div className="card">
      <h2>{title}</h2>

      <div className="hovercard">
        <img src={image} alt={title} />

        <div className="overlay">

          {/* Description sirf Project me */}
          {type === "Project" && (
            <p className="description">{description}</p>
          )}

          {/* Buttons sirf Project me */}
          {type === "Project" && (
            <div className="project-btns">
              <a href={github} target="_blank" rel="noreferrer">
                <button>GitHub</button>
              </a>

              <a href={live} target="_blank" rel="noreferrer">
                <button>Live Demo</button>
              </a>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Card;
