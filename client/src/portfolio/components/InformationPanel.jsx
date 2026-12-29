import { ArrowUpRight, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import PortfolioContent from "./PortfolioContent.jsx";

const panelTitles = {
  about: ["A LITTLE ABOUT ME", "The person behind the pixels."],
  projects: ["SELECTED WORK", "Things I’ve helped bring to life."],
  skills: ["THE TOOLKIT", "Curiosity, made practical."],
  experience: ["THE JOURNEY", "Where I’ve learned by building."],
  contact: ["LET’S CONNECT", "Have something good in mind?"],
  personal: ["OFF THE CLOCK", "Small things that make the work."],
};

export default function InformationPanel({
  panel,
  onClose,
  selectedSkill,
  onSelectSkill,
  selectedExperience,
  onSelectExperience,
  selectedPersonal,
}) {
  const reduceMotion = useReducedMotion();
  const [kicker, title] = panelTitles[panel] || panelTitles.about;

  return (
    <motion.aside
      className="information-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="panel-title"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: reduceMotion ? 0 : 0.3 }}
    >
      <header className="panel-header">
        <div><p>{kicker}</p><h2 id="panel-title">{title}</h2></div>
        <button className="panel-close" type="button" onClick={onClose} aria-label="Close panel"><X size={18} /></button>
      </header>
      <div className="panel-body">
        <PortfolioContent
          panel={panel}
          selectedSkill={selectedSkill}
          onSelectSkill={onSelectSkill}
          selectedExperience={selectedExperience}
          onSelectExperience={onSelectExperience}
          selectedPersonal={selectedPersonal}
        />
      </div>
      <footer className="panel-footer">
        <span>RAHUL GUPTA / PORTFOLIO</span>
        <a href="https://github.com/rahuldsa/" target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight size={13} /></a>
      </footer>
    </motion.aside>
  );
}
