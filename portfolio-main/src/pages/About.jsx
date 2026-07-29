import "./About.css";
import {
  FaUserGraduate,
  FaChartBar,
  FaLaptopCode,
  FaLightbulb,
} from "react-icons/fa";

function About() {
  return (
    <section className="about">
      <div className="about-card">
        <h2>About Me</h2>

        <p className="about-text">
          I am a third-year B.Tech Computer Science Engineering student at the
          University of Petroleum and Energy Studies (UPES), passionate about
          Full Stack Development, Data Analytics, and Software Engineering.
          During my Business Operations & Data Analysis Internship at Hyperpure
          (Zomato), I worked on product catalog analysis, pricing optimization,
          category expansion, supplier analysis, customer segmentation, and
          business insights using Excel. I enjoy solving real-world problems,
          developing responsive web applications, and continuously learning new
          technologies to create impactful digital solutions.
        </p>

        <div className="about-grid">
          <div className="about-item">
            <FaLaptopCode />
            <span>Full Stack Web Development</span>
          </div>

          <div className="about-item">
            <FaChartBar />
            <span>Data Analysis & Business Intelligence</span>
          </div>

          <div className="about-item">
            <FaLightbulb />
            <span>Problem Solving & Analytical Thinking</span>
          </div>

          <div className="about-item">
            <FaUserGraduate />
            <span>B.Tech CSE (3rd Year)</span>
          </div>
        </div>

        <div className="about-tags">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>HTML5</span>
          <span>CSS3</span>
          <span>Python</span>
          <span>SQL</span>
          <span>Excel</span>
          <span>Git</span>
          <span>GitHub</span>
        </div>
      </div>
    </section>
  );
}

export default About;