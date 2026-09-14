import "./Home.css";
import {
  FaBriefcase,
  FaBookOpen,
  FaLaptopCode,
  FaChartLine,
} from "react-icons/fa";

import profile from "../assets/images/suhani.jpeg";

function Home() {
  return (
    <section className="home">

      {/* HERO CARD */}
      <div className="home-card">
        <img className="profile-img" src={profile} alt="Profile" />

        <h1>Suhani Chadha</h1>
        <h3>B.Tech CSE (3rd Year) | Full Stack Developer | Data Analyst</h3>

        <p className="tagline">
           Passionate about building scalable web applications and leveraging data
           analytics to solve real-world business challenges. Experienced in React,
          Python, SQL, and Excel, with hands-on industry experience through my
        internship at Hyperpure (Zomato).
        </p>
      </div>

      {/* EXPERIENCE SECTION */}
      <div className="experience-section">

        <h2 className="section-title">Professional Profile</h2>

        <div className="cards-grid">

          {/* Education */}
          <div className="exp-card">
            <h3>
              <FaBookOpen style={{ marginRight: "8px" }} />
              Education
            </h3>
            <p>
              <strong>B.Tech Computer Science Engineering</strong>
              <br />
              University of Petroleum & Energy Studies (UPES)
              <br />
              3rd Year 
            </p>
          </div>

          {/* Skills */}
<div className="exp-card">
  <h3>
    <FaLaptopCode style={{ marginRight: "8px" }} />
    Technical Skills
  </h3>

  <ul>
    <li>JavaScript</li>
    <li>Python</li>
    <li>Java</li>
    <li>SQL</li>
    <li>React.js</li>
    <li>HTML5 & CSS3</li>
    <li>Node.js & Express.js</li>
    <li>REST APIs</li>
    <li>Data Structures & Algorithms</li>
    <li>Object-Oriented Programming</li>
    <li>Pandas & NumPy</li>
    <li>Excel & Data Visualization</li>
    <li>Git & GitHub</li>
    <li>VS Code & Postman</li>
  </ul>
</div>

          {/* Experience */}
          <div className="exp-card highlight">
            <h3>
              <FaBriefcase style={{ marginRight: "8px" }} />
              Experience
            </h3>

            <p>
              <strong>Business Operations & Data Analysis Intern</strong>
              <br />
              Hyperpure (Zomato)
            </p>

            <ul>
              <li>Analyzed product catalogs and pricing data.</li>
              <li>Worked on category, supplier, and city expansion strategies.</li>
              <li>Performed customer segmentation and business analysis.</li>
              <li>Prepared Excel-based reports and operational insights.</li>
            </ul>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Home;