import React from "react";
import "./Skills.css";
import { FaCode, FaServer } from "react-icons/fa";
import {
  SiJavascript,
  SiReact,
  SiExpress,
  SiBootstrap,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPython // ✅ Added Python icon
} from "react-icons/si";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { icon: <SiHtml5 />, title: "HTML", desc: "Structure of web pages" },
        { icon: <SiCss3 />, title: "CSS", desc: "Styling and layout design" },
        { icon: <SiJavascript />, title: "JavaScript", desc: "Interactive and dynamic web functionality" },
        { icon: <SiReact />, title: "React", desc: "Modern UI with reusable components" },
        { icon: <SiBootstrap />, title: "Bootstrap", desc: "Responsive design framework" },
        { icon: <SiTailwindcss />, title: "Tailwind CSS", desc: "Utility-first styling framework" }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { icon: <FaServer />, title: "Node.js", desc: "Server-side JavaScript runtime" },
        { icon: <SiExpress />, title: "Express.js", desc: "Minimalist backend framework" },
        { icon: <FaCode />, title: "EJS", desc: "Embedded JavaScript templating" }
      ]
    },
    {
      title: "Programming Languages",
      skills: [
        { icon: <SiPython />, title: "Python", desc: "Robust, versatile programming language" } // ✅ Corrected
      ]
    },
    {
      title: "Databases",
      skills: [
        { icon: <SiMysql />, title: "MySQL", desc: "Relational database management system" },
      ]
    },
    {
      title: "Version Control",
      skills: [
        { icon: <SiGit />, title: "Git", desc: "Track and manage code changes" },
        { icon: <SiGithub />, title: "GitHub", desc: "Collaborative code hosting platform" }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="section-title">
        <h1>My Skills</h1>
      </div>
      {skillCategories.map((category, idx) => (
        <div key={idx} className="skill-category">
          <h3 className="category-title">{category.title}</h3>
          <div className="skills-container">
            {category.skills.map((skill, index) => (
              <div className="skill-card" key={index}>
                <div className="icon">{skill.icon}</div>
                <h4>{skill.title}</h4>
                <p>{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Skills;
