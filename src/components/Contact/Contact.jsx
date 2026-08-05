import React from 'react'
import "./Contact.css"
import con from "../../assets/image.png"
import { useState } from 'react'

const Contact = () => {

  const [formData, setFormData] = useState({
    username: "",
    Email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Name is required";
    }

    if (!formData.Email.trim()) {
      newErrors.Email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.Email)) {
      newErrors.Email = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    if (!validate()) {
      e.preventDefault();
    }
  };
  return (
    <div id="contact">
      <div className="leftcontact">
        <img src={con} alt="" />
      </div>
     
      <div className="rightcontact">
        <form action="https://formspree.io/f/mpqenggj" method='post' onSubmit={handleSubmit}>
          <input name='username' type="text" placeholder='Name' value={formData.username}
            onChange={handleChange} />{errors.username && <p className="error">{errors.username}</p>}

          <input name="Email" type="email" placeholder='Email' value={formData.Email}
            onChange={handleChange} />{errors.Email && <p className="error">{errors.Email}</p>}

          <textarea name="message" id="textarea" placeholder='Message Me' value={formData.message}
            onChange={handleChange}></textarea>{errors.message && <p className="error">{errors.message}</p>}
            
          <input type="Submit" id='btn' value="Submit" />
        </form>
      </div>
    </div>
  )
}

export default Contact
