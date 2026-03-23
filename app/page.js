import Image from "next/image";
import ContactForm from "./components/ContactForm";

const services = [
  {
    icon: "</>",
    title: "Frontend Development",
  },
  {
    icon: "▤",
    title: "Backend Development",
  },
  {
    icon: "▭",
    title: "Responsive Design",
  },
  {
    icon: "◫",
    title: "UI Implementation",
  },
];

const projects = [
  {
    img: "/images/opay.png",
    link: "https://o-pay.vercel.app/",
    category: "WEB APPS",
    title: "Opay clone",
    description:
      "HTML AND CSS implementation of the Opay landing page, showcasing responsive design and modern UI techniques.",
  },
  {
    img: "/images/aura.png",
    link: "https://hi-mu-orpin.vercel.app/",
    category: "WEB APPS",
    title: "Aura Studio",
    description:
      "A responsive clone of the Aura website, built with modern web technologies.",
  },
  {
    img: "/images/Tourism.png",
    link: "https://nextjsproject-rho-flax.vercel.app/",
    category: "WEB APPS",
    title: "Travel: Global travel & Tourism  Explorer",
    description:
      "App to explore countries, tourist attractions, stats, and weather information.",
  }
];

const expertise = {
  frontend: ["Next.js", "React", "HTML", "CSS", "Tailwind CSS", ],
  backend: ["backend, django"],
  tools: ["Git", "GitHub", "VS Code", ],
};

export default function Home() {
  return (
    <main className="portfolio">
      <header className="topbar">
        <a href="#home" className="brand">
          Millicent<span></span>
        </a>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="btn btn-outline top-hire">
          Hire Me
        </a>
      </header>

      <section id="home" className="hero section">
        <div className="hero-copy">
          <p className="eyebrow">Professional Web Developer</p>
          <h1>
            Millicent <span>Ekeke</span>
          </h1>
          <p className="lead">
            Crafting exceptional digital experiences with precision, elegance,
            and modern technology.
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-solid">
              View My Work
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-photo-wrap">
          <div className="photo-frame" aria-hidden="true" />
          <Image
            src="/images/img3.jpg"
            alt="Millicent portrait"
            width={900}
            height={1125}
            className="hero-photo"
            priority
          />
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="intro-head">
          <div>
            <p className="eyebrow">Introduction</p>
            <h2>
              Turning Ideas Into <span>Digital Reality</span>
            </h2>
          </div>
          <p>
            I&apos;m a dedicated web developer who combines technical expertise
            with a keen eye for design. I build modern, performant, and
            user-centric web applications that help businesses stand out in the
            digital landscape. Every project is an opportunity to create
            something exceptional.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <span className="card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="about section">
        <h2 className="center-title">
          About <span>Me</span>
        </h2>
        <div className="about-content">
          <Image
            src="/images/img3.jpg"
            alt="Millicent in blazer"
            width={900}
            height={1125}
            className="about-photo"
          />
          <div>
            <h3>A Passionate Developer</h3>
            <p>
              I&apos;m Millicent Ekeke, a professional web developer with a
              strong foundation in computer science and a passion for creating
              elegant, high-performance digital solutions. I specialize in
              building modern web applications that combine beautiful design
              with robust functionality.
            </p>
            <p>
              My approach blends technical precision with creative thinking,
              ensuring every project I deliver exceeds expectations and provides
              real value to clients and their users.
            </p>
          </div>
        </div>
      </section>

      <section id="work" className="work section">
        <div className="work-filters">
          <button className="filter active">PROJECTS</button>
          
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-top">
                <Image
                  src={project.img}
                  alt={`${project.title} preview`}
                  width={1200}
                  height={720}
                  className="project-image"
                />
              </div>
              <div className="project-body">
                <p className="eyebrow">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  View Project ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="education section">
        <h2 className="sub-title">Education</h2>
        <article className="edu-card">
          <div className="edu-icon" aria-hidden="true">
            EDU
          </div>
          <div className="edu-copy">
            <h3>Higher National Diploma in Computer Science</h3>
            <p>Delta State Polytechnic Otefe Oghara</p>
            <span>Class 2022</span>
          </div>
        </article>
      </section>

      <section className="expertise section">
        <h2 className="sub-title">Technical Expertise</h2>
        <div className="expertise-grid">
          <article>
            <p className="eyebrow">Frontend</p>
            <div className="chip-wrap">
              {expertise.frontend.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </article>
          <article>
            <p className="eyebrow">Backend</p>
            <div className="chip-wrap">
              {expertise.backend.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </article>
          <article>
            <p className="eyebrow">Tools</p>
            <div className="chip-wrap">
              {expertise.tools.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section id="contact" className="contact section">
        <p className="eyebrow center-eyebrow">Get In Touch</p>
        <h2>
          Let&apos;s <span>Connect</span>
        </h2>
        <div className="contact-grid">
          <ContactForm />

          <aside className="contact-side">
            <h3>Let&apos;s Work Together</h3>
            <p>
              I&apos;m always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision. Feel free to reach out through
              the form or any of the channels below.
            </p>
            <div className="contact-links">
              <a href="mailto:millicentekeke25@gmail.com">
                <span className="icon-box">@</span>
                millicentekeke25@gmail.com
              </a>
              <a href="#" aria-label="LinkedIn Profile">
                <span className="icon-box">in</span>
                LinkedIn Profile
              </a>
              <a href="#" aria-label="GitHub Profile">
                <span className="icon-box">GH</span>
                GitHub Profile
              </a>
            </div>
          </aside>
        </div>
      </section>

      <footer className="site-footer">
        <p>© 2026 Millicent Ekeke. All rights reserved.</p>
        <div className="footer-icons">
          <a href="#" aria-label="GitHub">
            GH
          </a>
          <a href="#" aria-label="LinkedIn">
            in
          </a>
          <a href="mailto:millicentekeke25@gmail.com" aria-label="Email">
            @
          </a>
        </div>
      </footer>
    </main>
  );
}
