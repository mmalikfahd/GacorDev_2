import { useEffect } from "react";
import skillsData from "../data/skills";
import "./About.css";

export default function About() {
  useEffect(() => {
    if (typeof feather !== "undefined") feather.replace();
  });

  return (
    <section className="about">
      <div className="about-container">
        <h2 className="about-heading">
          About <span className="about-heading-accent">Me</span>
        </h2>
        <div className="about-divider" />

        <div className="about-content">
          <div className="about-avatar-wrap">
            <div className="about-avatar-ring" />
            <div className="about-avatar">
              <img src="/images/profile.jpg" alt="Muhammad Malik Fahd" />
            </div>
          </div>
          <div className="about-text">
            <p className="about-bio">
              Hello, I'm <strong>Muhammad Malik Fahd</strong>, a student from <strong>HSI BOARDING SCHOOL</strong> and creative web developer who enjoys building clean, modern, and user-friendly websites. I focus on simple layouts, smooth interactions, and designs that feel easy to understand.
            </p>

            <h3 className="about-subheading">
              My <span className="about-heading-accent">Skills</span>
            </h3>
            <div className="skill-grid">
              {skillsData.map((s) => (
                <SkillCard key={s.label} {...s} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillCard({ icon, label, color }) {
  return (
    <div className="skill-card">
      <i className={icon} style={{ color, fontSize: "1.6rem" }} />
      <span className="skill-card-label">{label}</span>
    </div>
  );
}
