import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.js";
import Clapperboard from "lucide-react/dist/esm/icons/clapperboard.js";
import Film from "lucide-react/dist/esm/icons/film.js";
import Mail from "lucide-react/dist/esm/icons/mail.js";
import Play from "lucide-react/dist/esm/icons/play.js";
import Scissors from "lucide-react/dist/esm/icons/scissors.js";
import Send from "lucide-react/dist/esm/icons/send.js";
import Sparkles from "lucide-react/dist/esm/icons/sparkles.js";
import Volume2 from "lucide-react/dist/esm/icons/volume-2.js";
import Wand2 from "lucide-react/dist/esm/icons/wand-2.js";
import React, { useEffect, useMemo, useState } from "react";
import { fallbackProfile, fallbackProjects, fallbackServices } from "./data/fallback.js";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [profile, setProfile] = useState(fallbackProfile);
  const [projects, setProjects] = useState(fallbackProjects);
  const [services, setServices] = useState(fallbackServices);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "Reels & Shorts",
    message: ""
  });
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const loadPortfolio = async () => {
      try {
        const [profileResponse, projectResponse] = await Promise.all([
          fetch(`${API_URL}/api/profile`),
          fetch(`${API_URL}/api/projects`)
        ]);

        if (profileResponse.ok) {
          const data = await profileResponse.json();
          setProfile(data.profile);
          setServices(data.services);
        }

        if (projectResponse.ok) {
          const data = await projectResponse.json();
          setProjects(data.projects);
        }
      } catch {
        setStatus("Demo content loaded. Start the backend to enable live API data.");
      }
    };

    loadPortfolio();
  }, []);

  const marqueeSkills = useMemo(() => [...profile.skills, ...profile.skills], [profile.skills]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setStatus("");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to send your request.");
      }

      setStatus(data.message);
      setForm({ name: "", email: "", projectType: "Reels & Shorts", message: "" });
    } catch (error) {
      setStatus(error.message || "Backend offline. Please try again after starting the server.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="page-shell">
      <nav className="nav">
        <a className="brand" href="#top" aria-label="Uday portfolio home">
          <span>U</span>
          Uday Cuts
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href={`mailto:${profile.email}`}>
          <Mail size={17} />
          Book edit
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <Clapperboard size={16} />
            {profile.role}
          </p>
          <h1>{profile.name} edits videos that hold attention frame by frame.</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="primary-action" href="#work">
              Watch the work
              <Play size={18} fill="currentColor" />
            </a>
            <a className="secondary-action" href="#contact">
              Start a project
              <ArrowRight size={18} />
            </a>
          </div>
          <div className="stats-grid" aria-label="Portfolio stats">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="edit-suite" aria-label="Video editing showcase visual">
          <div className="viewer">
            <div className="viewer-topbar">
              <span />
              <span />
              <span />
            </div>
            <div className="preview-frame">
              <div className="frame-grain" />
              <button className="play-button" aria-label="Play showreel preview">
                <Play size={30} fill="currentColor" />
              </button>
              <div className="preview-caption">
                <span>SHOWREEL</span>
                <strong>00:42</strong>
              </div>
            </div>
          </div>
          <div className="timeline" aria-hidden="true">
            {["#f45b69", "#2ec4b6", "#ff9f1c", "#ffffff", "#7b61ff"].map((color, index) => (
              <div className="track" key={`${color}-${index}`}>
                <span style={{ "--track-color": color, "--track-width": `${38 + index * 11}%` }} />
                <span style={{ "--track-color": color, "--track-width": `${24 + index * 9}%` }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="skill-strip" aria-label="Editing skills">
        <div>
          {marqueeSkills.map((skill, index) => (
            <span key={`${skill}-${index}`}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section-header" id="work">
        <p className="eyebrow">
          <Film size={16} />
          Featured edits
        </p>
        <h2>Work built for brands, creators, and campaigns.</h2>
      </section>

      <section className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title} style={{ "--accent": project.accent }}>
            <div className="project-poster">
              <span className="poster-number">0{index + 1}</span>
              <div className="poster-bars">
                <span />
                <span />
                <span />
              </div>
              <button aria-label={`Play ${project.title}`}>
                <Play size={22} fill="currentColor" />
              </button>
            </div>
            <div className="project-body">
              <div className="project-meta">
                <span>{project.category}</span>
                <span>{project.format}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <strong className="project-result">{project.result}</strong>
            </div>
          </article>
        ))}
      </section>

      <section className="services-section" id="services">
        <div className="section-header compact">
          <p className="eyebrow">
            <Wand2 size={16} />
            Editing desk
          </p>
          <h2>Everything needed to turn footage into a finished story.</h2>
        </div>
        <div className="service-grid">
          {services.map((service, index) => {
            const icons = [Scissors, Volume2, Sparkles, Clapperboard];
            const Icon = icons[index % icons.length];
            return (
              <article className="service-card" key={service.title}>
                <Icon size={24} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="process">
        <div>
          <p className="eyebrow">
            <Scissors size={16} />
            Process
          </p>
          <h2>From messy footage to clean final export.</h2>
        </div>
        <div className="process-steps">
          {["Brief & references", "Story cut", "Sound, grade, motion", "Final exports"].map((step, index) => (
            <div className="process-step" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">
            <Send size={16} />
            Project request
          </p>
          <h2>Send footage, goals, and references. I will shape the edit.</h2>
          <p>{profile.availability}</p>
          <div className="contact-lines">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
          </label>
          <label>
            Project type
            <select name="projectType" value={form.projectType} onChange={handleChange}>
              <option>Reels & Shorts</option>
              <option>YouTube Video</option>
              <option>Brand Promo</option>
              <option>Monthly Retainer</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your footage, deadline, and editing style."
              required
            />
          </label>
          <button type="submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send request"}
            <Send size={18} />
          </button>
          {status ? <p className="form-status">{status}</p> : null}
        </form>
      </section>
    </main>
  );
}

export default App;
