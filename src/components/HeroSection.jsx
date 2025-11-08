import React from "react";
import "./HeroSection.css";
import Project from "./Project";

export default function HeroSection() {
  const card = [
    {
      title: "Personalized Diet Plans",
      img: "./diet-plan.png",
    },
    {
      title: "Nutrition Counselling  ",
      img: "./counselling.png",
    },

    {
      title: "weight management",
      img: "./weight-management.png",
    },
    {
      title: "online session",
      img: "./meeting.png",
    },
  ];
  return (
    <div className="home-container">
      <header className="hero-section">
        <h1>Welcome to My Nutrition Hub</h1>
        <p>Eat Healthy, Stay Fit, Live Happy!</p>
      </header>
      <section className="services-section">
        <h2>Our Services</h2>
        <ul className="card-service">
          {card.map((curr, index) => {
            return (
              <li className="card" key={index}>
                <img src={curr.img} alt="" />
                <h3>{curr.title}</h3>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="intro-section">
        <h2>About</h2>
        <p>
          I’m a certified dietitian helping people achieve their health goals
          through balanced nutrition and sustainable lifestyle changes.
        </p>
      </section>
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "1rem", 
          marginTop:"1rem"
        }}
      >
        <Project
          title="TODO-APP"
          detail="create,completion check,deletion,and also support local storage concept"
          link="https://my-todo-khaki.vercel.app/"
        
        />
                <Project
          title="WEATHER-APP"
          detail="by entering any city you will get current weather updates"
          link="https://finalweather-app.vercel.app"

        />

      </section>
    </div>
  );
}
