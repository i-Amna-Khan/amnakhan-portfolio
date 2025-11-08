import { RiInstagramFill } from "react-icons/ri";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
// import{User,Mail,MessgeSquare } from "lucide-react"
import "./ContactForm.css";
import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    message: "",
  });
  const [success, setSuccess] = useState("waiting");

  //Handle input field changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  //Handle form submission
  const handleFormSubmission = (e) => {
    e.preventDefault();
    setSuccess("loading");
    const formUrl =
"https://docs.google.com/forms/d/e/1FAIpQLSeY3yWvKyHL1gKjGbvBp6SfQIcBNZpwjQeIa6_1cUxfp-CiEg/formResponse" 
   const formBody = new FormData();
    formBody.append("entry.480474719", formData.username);
    formBody.append("entry.231030387", formData.email);
    formBody.append("entry.712518255", formData.message);

    fetch(formUrl, {
      method: "POST",
      mode: "no-cors",
      body: formBody,
    }).then(() => {
        setSuccess("success");
        setFormData({ username: "", email: "", message: "" });
      })
      .catch(() => setStatus("error"));
  };
  return (
    <div className="qna-form">
      <form onSubmit={handleFormSubmission} className="contact-form">
        <h3>Any Queries...</h3>
        <input
          type="text"
          placeholder=" Enter your name"
          value={formData.username}
          onChange={handleInputChange}
          name="username"
        />
        <input
          type="email"
          value={formData.email}
          placeholder=" Enter your email"
          onChange={handleInputChange}
          name="email"
        />
        <textarea
          value={formData.message}
          name="message"
          onChange={handleInputChange}
          placeholder="write your query here..."
        ></textarea>
        <button type="submit">
          {success === "loading" ? "sending..." : "Send message"}
        </button>
        <h3>{success==="success"?"message send successfully":""}</h3>
      </form>
      <div className="social-links">
        <h3>Social Platforms</h3>
        <div className="social-platforms">
          <a href="#" className="btn">
            <span>
              <RiInstagramFill />
            </span>
            <span>Instagram</span>
          </a>
          <a href="#" className="btn">
            <span>
              <FaLinkedin />
            </span>
            <span>LinkedIn</span>
          </a>
          <a href="#" className="btn">
            <span>
              <FaGithub />
            </span>
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
}
