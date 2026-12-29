import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Command } from "lucide-react";
import { profile } from "../../data/profile.js";

export default function WelcomeOverlay({ onExplore, onTraditional }) {
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion ? { duration: 0 } : { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] };

  return (
    <div className="welcome-backdrop">
      <motion.section
        className="welcome-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        <div className="welcome-topline">
          <span className="status-light" />
          <span>PERSONAL WORKSPACE / 01</span>
          <Command size={15} aria-hidden="true" />
        </div>
        <p className="welcome-eyebrow">WELCOME IN</p>
        <h1 id="welcome-title">Hey, I’m<br /><em>{profile.name}.</em></h1>
        <p className="welcome-role">{profile.greeting}</p>
        <p className="welcome-description">{profile.introduction}</p>
        <div className="welcome-actions">
          <button className="primary-action" type="button" onClick={onExplore} autoFocus>
            Explore workspace <ArrowRight size={17} />
          </button>
          <button className="secondary-action" type="button" onClick={onTraditional}>
            View traditional portfolio <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="welcome-footer">
          <span>DRAG TO LOOK AROUND</span>
          <span>CLICK AN OBJECT TO EXPLORE</span>
        </div>
      </motion.section>
    </div>
  );
}
