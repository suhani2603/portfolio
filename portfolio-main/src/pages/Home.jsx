import "./Home.css";
import { 
  FaChalkboardTeacher,
  FaBookOpen,
  FaLaptopCode,
  FaBrain,
  FaCogs,
  FaTrophy 
} from "react-icons/fa";

import profile from "../assets/images/suhani.jpeg";

function Home() {
  return (
    <section className="home">

      {/* HERO CARD */}
      <div className="home-card">
        <img className="profile-img" src={profile} alt="Profile" />

        <h1>Suhani Chadha</h1>
        <h3>B.Tech CSE Student | Frontend Developer</h3>

        <p className="tagline">
          Passionate about building responsive and user-friendly web applications 
          using HTML, CSS, JavaScript and React. Currently exploring full stack development.
        </p>
      </div>

      {/* EXPERIENCE SECTION */}
      <div className="experience-section">

        <h2 className="section-title">My Skills & Learning</h2>

        <div className="cards-grid">

          <div className="exp-card">
            <h3>
              <FaBookOpen style={{ marginRight: "8px" }} />
              Education
            </h3>
            <p>B.Tech in Computer Science Engineering (2nd Year)</p>
          </div>

          <div className="exp-card">
            <h3>
              <FaLaptopCode style={{ marginRight: "8px" }} />
              Skills
            </h3>
            <ul>
              <li>HTML, CSS, JavaScript</li>
              <li>React Basics</li>
              <li>Java & Python</li>
              <li>Git & GitHub</li>
            </ul>
          </div>

          <div className="exp-card highlight">
            <h3>
              <FaBrain style={{ marginRight: "8px" }} />
              Projects
            </h3>
            <br/>
            <p>
              Built projects like Calculator App, Movie Ticket Booking App, 
              and Password Strength Checker as part of academic learning.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Home;