import "./App.css";
import { useState, useEffect } from "react";
import profile from "./assets/image.png";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Typing effect
  const [text, setText] = useState("");
  const fullText = "Frontend React Developer";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Scroll active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "projects", "contact"];
      sections.forEach((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top < 200 && top > -200) setActive(sec);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">M.Faraz</h2>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["home", "about", "services", "projects", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={active === item ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.toUpperCase()}
            </a>
          ))}
        </div>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
      </nav>

   {/* Hero */}
<section className="hero" id="home">

  {/* Left Side */}
  <div className="hero-text">
    <h1>Hi, I'm Faraz 👋</h1>
    <h3>{text}</h3>

    <p>
      I am a Frontend React Developer who builds modern and responsive web applications.
    </p>

    <button>Download CV</button>
  </div>

  {/* Right Side */}
  

<div className="hero-img">
  <img src={profile} alt="profile" />
</div>

</section>

      {/* About */}
<section className="section" id="about">
  <h2>About Me</h2>

  <p className="about-text">
    I'm a passionate <strong>Frontend Developer</strong> specializing in building
    modern, responsive, and user-friendly web applications using React, JavaScript,
    HTML, and CSS. I enjoy turning ideas into real-world digital experiences.
  </p>

  <p className="about-text">
    I focus on writing clean and efficient code, creating attractive UI designs,
    and ensuring smooth user experience across all devices. I am always eager to
    learn new technologies and improve my development skills.
  </p>

  {/* Skills */}
  <div className="skills">
    <h3>My Skills</h3>
    <div className="skill-tags">
      <span>HTML</span>
      <span>CSS</span>
      <span>JavaScript</span>
      <span>React JS</span>
      <span>Git</span>
      <span>Video Editing</span>
    </div>
  </div>
</section>

      {/* Services */}
  <section className="section dark" id="services">
  <h2>Services</h2>

  <div className="grid">

    <div className="card">
      🌐 <h3>Web Development</h3>
      <p>
        I create responsive, fast, and modern websites using React, HTML, CSS,
        and JavaScript. My focus is on clean design, performance, and user experience
        to help your business grow online.
      </p>
    </div>

    <div className="card">
      🎨 <h3>UI Design</h3>
      <p>
        I design clean and user-friendly interfaces with modern layouts, proper
        color combinations, and smooth user experience. My goal is to make your
        website visually attractive and easy to use.
      </p>
    </div>

    <div className="card">
      ⚡ <h3>Optimization</h3>
      <p>
        I improve website performance by optimizing code, reducing load time,
        and ensuring smooth functionality across all devices. Fast websites
        increase user engagement and ranking.
      </p>
    </div>

  </div>
</section>
      {/* Projects */}
 <section className="section" id="projects">
  <h2>Projects</h2>

  <div className="grid">

    <div className="card">
      <h3>🍰 Bakery App</h3>
      <p>
        A modern bakery website with product listings, attractive UI, and responsive design.
        Built using React and CSS for a smooth user experience.
      </p>
    </div>

    <div className="card">
      <h3>🌦 Weather App</h3>
      <p>
        A real-time weather application that fetches data from an API and shows temperature,
        location, and weather conditions dynamically.
      </p>
    </div>

    <div className="card">
      <h3>💼 Portfolio Website</h3>
      <p>
        My personal portfolio showcasing projects, skills, and contact information.
        Designed with modern UI and responsive layout using React.
      </p>
    </div>

    <div className="card">
      <h3>🏠 Hostel Management System</h3>
      <p>
        A system to manage hostel records including student data, room allocation,
        and basic management features for better organization.
      </p>
    </div>

  </div>
</section>

      {/* Contact */}
<section className="contact-section" id="contact">

  <h1 className="contact-title">Let's Work <span>Together</span></h1>
  <p className="contact-sub">
    Have a project in mind? I'd love to hear about it.
  </p>

  <div className="contact-container">

    {/* LEFT SIDE */}
    <div className="contact-left">

      <h3>Get in Touch</h3>

      <div className="info">
        <div>
          <h4>Email</h4>
          <p>farazosheikh74@gmail.com</p>
        </div>

        <div>
          <h4>Phone</h4>
          <p>+923012296607</p>
        </div>

        <div>
          <h4>Location</h4>
          <p>Pakistan</p>
        </div>
      </div>

    </div>

    {/* RIGHT SIDE */}
    <div className="contact-right">

      <div className="form-row">
        <input type="text" placeholder="Your name" />
        <input type="email" placeholder="your@email.com" />
      </div>

      <div className="form-row">
        <input type="text" placeholder="+92 300 0000000" />
        <select>
          <option>Select a service</option>
          <option>Web Development</option>
          <option>UI Design</option>
          <option>Optimization</option>
        </select>
      </div>

      <textarea placeholder="Tell me about your project..."></textarea>

      <button>Send Message</button>

    </div>

  </div>
</section>

     <footer className="footer">

  <div className="footer-container">

    {/* Left */}
    <div className="footer-left">
      <h3>M. Faraz</h3>
      <p>
        Frontend Developer building modern and responsive web applications.
        Building digital solutions that drive business growth.
      </p>
    </div>

    {/* Center */}
    <div className="footer-links">
      <h4>Quick Links</h4>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#services">Services</a>
      <a href="#contact">Contact</a>
    </div>

    {/* Right */}
    <div className="footer-social">
      <h4>Connect</h4>
      <a href="#">GitHub</a>
      <a href="#">LinkedIn</a>
      <a href="#">Instagram</a>
      <a href="#">Facebook</a>
      <a href="#">WhatsApp</a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 M. Faraz | All rights reserved</p>
  </div>

</footer>
    </div>
  );
}

export default App;