import { motion } from "framer-motion";
import DecorativePattern from "./DecorativePattern";
import SoftwareLogo from "./SoftwareLogo";
import premiereLogo from "@/assets/premiere-pro.png";
import afterEffectsLogo from "@/assets/after-effects.png";
import davinciLogo from "@/assets/davinci-resolve.png";
import filmoraLogo from "@/assets/filmora.png";
import capcutLogo from "@/assets/capcut.png";
import canvaLogo from "@/assets/canva.png";

const skills = [
  "Video Editing",
  "Content Strategy & Creation",
  "Storytelling & Narrative Structure",
  "Cinematography & Framing",
  "Hook & Pacing Optimization",
  "Clean Cuts & Smooth Transitions",
  "Captions & Subtitles",
  "Creator Collaboration",
  "Feedback-driven Revisions",
];

const softwareList = [
  { name: "Premiere Pro", icon: <img src={premiereLogo} alt="Premiere Pro" className="max-w-full max-h-full object-contain" />, bgColor: "bg-[#9999FF]" },
  { name: "After Effects", icon: <img src={afterEffectsLogo} alt="After Effects" className="max-w-full max-h-full object-contain transform scale-125" />, bgColor: "bg-[#9999FF]" },
  { name: "DaVinci Resolve", icon: <img src={davinciLogo} alt="DaVinci Resolve" className="max-w-full max-h-full object-contain transform scale-125" />, bgColor: "bg-davinci" },
  { name: "Filmora", icon: <img src={filmoraLogo} alt="Filmora" className="max-w-full max-h-full object-contain transform scale-90" />, bgColor: "bg-filmora" },
  { name: "CapCut", icon: <img src={capcutLogo} alt="CapCut" className="max-w-full max-h-full object-contain" />, bgColor: "bg-charcoal" },
  { name: "Canva", icon: <img src={canvaLogo} alt="Canva" className="max-w-full max-h-full object-contain" />, bgColor: "bg-[#00C4CC]" },
];

const SkillsSection = () => {
  return (
    <section className="py-20 px-6 bg-secondary/50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.02)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="section-title bg-gradient-to-r from-foreground via-accent-coral to-foreground bg-clip-text">SKILLS</h2>
          <motion.span
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-3xl text-accent-teal"
          >
            ✦
          </motion.span>
        </motion.div>

        {/* Decorative patterns */}
        <DecorativePattern variant="x-pattern" className="absolute top-10 right-10" />
        <DecorativePattern variant="x-pattern" className="absolute top-20 right-10" />

        <div className="md:grid md:grid-cols-2 gap-12 items-center">
          {/* Skills list */}
          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-3 md:space-y-4"
          >
            {skills.map((skill, index) => (
              <motion.li
                key={skill}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ x: 10, color: "hsl(var(--accent-coral))" }}
                className="flex items-start gap-3 cursor-default transition-colors"
              >
                <motion.span 
                  className="text-accent-coral mt-1"
                  whileHover={{ scale: 1.5 }}
                >•</motion.span>
                <span className="text-sm md:text-base lg:text-lg text-foreground/80">{skill}</span>
              </motion.li>
            ))}
          </motion.ul>

          {/* Software logos (grid on mobile, vertical column on md+) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-3 gap-8 justify-items-center md:grid md:grid-cols-2 md:grid-rows-3 md:gap-6 md:justify-items-center"
          >
            {softwareList.map((software, index) => (
              <SoftwareLogo
                key={software.name}
                name={software.name}
                icon={software.icon}
                bgColor={software.bgColor}
                delay={index * 0.1}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
