import { ArrowDown, ArrowLeft, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { education, experience } from "../../data/experience.js";
import { profile } from "../../data/profile.js";
import { projects } from "../../data/projects.js";
import { skillGroups } from "../../data/skills.js";
import ContactForm from "./ContactForm.jsx";

export default function TraditionalPortfolio({ onBackToWorkspace, fallback = false }) {
  return (
    <div className="traditional-page">
      <header className="traditional-header">
        <a className="traditional-brand" href="#traditional-home"><span>RG</span> RAHUL GUPTA</a>
        <nav aria-label="Traditional portfolio navigation">
          <a href="#traditional-about">About</a>
          <a href="#traditional-projects">Projects</a>
          <a href="#traditional-skills">Skills</a>
          <a href="#traditional-experience">Experience</a>
          <a href="#traditional-contact">Contact</a>
        </nav>
        {!fallback && <button className="traditional-back" type="button" onClick={onBackToWorkspace}><ArrowLeft size={15} /> Back to workspace</button>}
      </header>
      {fallback && <p className="webgl-fallback-note">3D rendering isn’t available in this browser. You’re viewing the accessible portfolio version.</p>}

      <main>
        <section className="traditional-hero" id="traditional-home">
          <div className="traditional-hero-grid" aria-hidden="true" />
          <motion.div className="traditional-hero-content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="trad-kicker"><span className="status-light" /> REACT JS DEVELOPER / INDIA</p>
            <h1>Hey, I’m<br /><em>{profile.name}.</em></h1>
            <p className="traditional-tagline">{profile.greeting}</p>
            <p className="traditional-intro">{profile.introduction}</p>
            <div className="traditional-hero-actions">
              <a className="primary-action" href="#traditional-projects">Explore selected work <ArrowDown size={16} /></a>
              <a className="trad-social" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a className="trad-social" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            </div>
          </motion.div>
          <div className="hero-coordinate"><span>28° 24' 12.6" N</span><span>DEVELOPER / MAKER</span></div>
          <div className="traditional-hero-object" aria-hidden="true"><div className="hero-object-ring" /><div className="hero-object-core">RG<span>◌</span></div><i className="hero-object-orbit" /></div>
        </section>

        <section className="traditional-section traditional-about" id="traditional-about">
          <div className="trad-section-heading"><p className="trad-kicker">01 / THE PERSON</p><h2>Curious by nature.<br /><em>Builder by choice.</em></h2></div>
          <div className="trad-about-body">
            <p>{profile.introduction} I enjoy moving between frontend craft, backend foundations and experiments that make the web feel more alive.</p>
            <div className="trad-role-list">{profile.roles.map((role, index) => <span key={role}><small>0{index + 1}</small>{role}</span>)}</div>
            <div className="trad-current"><span className="status-light" /><div><small>CURRENTLY</small><b>{profile.currentRole}</b><span>{profile.currentProject} / {profile.currentFocus}</span></div></div>
          </div>
        </section>

        <section className="traditional-section traditional-projects" id="traditional-projects">
          <div className="trad-section-heading"><p className="trad-kicker">02 / SELECTED WORK</p><h2>Proof of <em>curiosity.</em></h2></div>
          <div className="trad-project-grid">
            {projects.map((project, index) => (
              <article className={`trad-project accent-${project.accent}`} key={project.id}>
                <div className="trad-project-visual"><span>0{index + 1}</span><b>{project.name}</b><small>{project.type}</small><div className="trad-visual-lines" /></div>
                <div className="trad-project-info"><div><p>{project.type}</p><h3>{project.name}</h3></div><a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live project`}><ArrowUpRight size={17} /></a></div>
                <p className="trad-project-description">{project.description}</p>
                <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <div className="trad-project-links"><a href={project.github} target="_blank" rel="noreferrer"><Github size={14} /> Source</a><a href={project.live} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={13} /></a></div>
              </article>
            ))}
          </div>
        </section>

        <section className="traditional-section traditional-skills" id="traditional-skills">
          <div className="trad-section-heading"><p className="trad-kicker">03 / THE TOOLKIT</p><h2>Useful tools.<br /><em>Open mind.</em></h2></div>
          <div className="trad-skill-grid">
            {skillGroups.map((group, index) => <article key={group.id}><span>0{index + 1}</span><h3>{group.name}</h3><p>{group.description}</p><div className="skill-chips">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}
          </div>
        </section>

        <section className="traditional-section traditional-experience" id="traditional-experience">
          <div className="trad-section-heading"><p className="trad-kicker">04 / EXPERIENCE & EDUCATION</p><h2>Learning by<br /><em>doing.</em></h2></div>
          <div className="trad-timeline">
            {experience.map((item, index) => <article key={item.id}><span className="timeline-index">0{index + 1}</span><div><p>{item.period}</p><h3>{item.role}</h3><b>{item.organization} / {item.project}</b><p>{item.description}</p></div></article>)}
            {education.map((item, index) => <article className="education-item" key={item.institution}><span className="timeline-index">ED</span><div><p>EDUCATION / 0{index + 1}</p><h3>{item.institution}</h3><b>{item.program}</b></div></article>)}
          </div>
        </section>

        <section className="traditional-contact" id="traditional-contact">
          <div className="trad-section-heading"><p className="trad-kicker">05 / SAY HELLO</p><h2>Good things start<br />with a <em>conversation.</em></h2></div>
          <ContactForm />
        </section>
      </main>
      <footer className="traditional-footer"><a className="traditional-brand" href="#traditional-home"><span>RG</span> RAHUL GUPTA</a><span>BUILT WITH CURIOSITY / © {new Date().getFullYear()}</span><a href="#traditional-home">BACK TO TOP ↑</a></footer>
    </div>
  );
}
