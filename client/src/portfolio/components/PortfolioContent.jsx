import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { education, experience } from "../../data/experience.js";
import { personalObjects } from "../../data/personal.js";
import { profile } from "../../data/profile.js";
import { projects } from "../../data/projects.js";
import { skillGroups } from "../../data/skills.js";
import ContactForm from "./ContactForm.jsx";

function ProjectGrid() {
  return (
    <div className="portfolio-project-grid">
      {projects.map((project, index) => (
        <article className={`portfolio-project-card accent-${project.accent}`} key={project.id}>
          <div className="project-card-topline"><span>0{index + 1} / SELECTED WORK</span>{project.featured && <b>FEATURED</b>}</div>
          <p className="project-card-type">{project.type}</p>
          <h3>{project.name}</h3>
          <p className="project-description">{project.description}</p>
          <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          <div className="project-links">
            <a href={project.github} target="_blank" rel="noreferrer"><Github size={14} /> Source <ExternalLink size={12} /></a>
            <a href={project.live} target="_blank" rel="noreferrer"><ArrowUpRight size={14} /> Live project</a>
          </div>
        </article>
      ))}
    </div>
  );
}

function AboutContent() {
  return (
    <div className="about-panel-content">
      <p className="panel-lead">{profile.introduction}</p>
      <p>I like connecting thoughtful interface work with the systems behind it: the component, the API, the data and the little details that make a product feel complete.</p>
      <div className="role-tags">{profile.roles.map((role) => <span key={role}>{role}</span>)}</div>
      <div className="current-role-card">
        <span className="status-light" />
        <div><small>CURRENTLY BUILDING</small><b>{profile.currentRole}</b><span>{profile.currentProject}</span></div>
      </div>
    </div>
  );
}

function SkillsContent({ selectedSkill, onSelectSkill }) {
  const current = skillGroups.find((group) => group.id === selectedSkill) || skillGroups[0];
  return (
    <div className="skills-content">
      <div className="skill-tabs" role="tablist" aria-label="Skill areas">
        {skillGroups.map((group) => (
          <button type="button" key={group.id} role="tab" aria-selected={current.id === group.id} onClick={() => onSelectSkill(group.id)}>
            <span>{group.name}</span><small>{String(group.skills.length).padStart(2, "0")}</small>
          </button>
        ))}
      </div>
      <div className="skill-detail" role="tabpanel">
        <span className="panel-kicker">CAPABILITY / {current.id.toUpperCase()}</span>
        <h3>{current.name}</h3>
        <p>{current.description}</p>
        <div className="skill-chips">{current.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </div>
    </div>
  );
}

function ExperienceContent({ selectedExperience, onSelectExperience }) {
  const current = experience.find((item) => item.id === selectedExperience) || experience[0];
  return (
    <div className="experience-content">
      <div className="timeline-list">
        {experience.map((item, index) => (
          <button className={current.id === item.id ? "is-selected" : ""} type="button" key={item.id} onClick={() => onSelectExperience(item.id)}>
            <span className="timeline-index">0{index + 1}</span><span><b>{item.role}</b><small>{item.organization} / {item.period}</small></span>
          </button>
        ))}
      </div>
      <article className="timeline-detail">
        <span className="panel-kicker">{current.period}</span>
        <h3>{current.organization}</h3>
        <p className="timeline-project">{current.project}</p>
        <p>{current.description}</p>
        <ul>{current.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
      </article>
      <div className="education-row"><span>EDUCATION</span>{education.map((item) => <p key={item.institution}><b>{item.institution}</b><small>{item.program}</small></p>)}</div>
    </div>
  );
}

function PersonalContent({ selectedPersonal }) {
  const current = personalObjects[selectedPersonal] || personalObjects.coffee;
  return (
    <div className="personal-content">
      <span className="panel-kicker">{current.eyebrow}</span>
      <h3>{current.title}</h3>
      <p>{current.description}</p>
      <div className="personal-object-list">
        {Object.entries(personalObjects).map(([id, item]) => <span className={selectedPersonal === id ? "is-selected" : ""} key={id}>{item.eyebrow.split(" / ")[0]}</span>)}
      </div>
    </div>
  );
}

export function ProjectContent() {
  return <ProjectGrid />;
}

export default function PortfolioContent({
  panel,
  selectedSkill,
  onSelectSkill,
  selectedExperience,
  onSelectExperience,
  selectedPersonal,
}) {
  if (panel === "about") return <AboutContent />;
  if (panel === "projects") return <ProjectGrid />;
  if (panel === "skills") return <SkillsContent selectedSkill={selectedSkill} onSelectSkill={onSelectSkill} />;
  if (panel === "experience") return <ExperienceContent selectedExperience={selectedExperience} onSelectExperience={onSelectExperience} />;
  if (panel === "contact") return <ContactForm />;
  if (panel === "personal") return <PersonalContent selectedPersonal={selectedPersonal} />;
  return null;
}
