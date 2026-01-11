import { motion } from "framer-motion";
import VideoReel from "./VideoReel";
import DecorativePattern from "./DecorativePattern";
import AnimatedBackground from "./AnimatedBackground";

// Sample video URLs - replace with actual reel URLs
const featuredProjects = [
  {
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    title: "Voice Over Edit",
  },
  {
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    title: "Documentary Style",
  },
  {
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    title: "Cinematic Reel",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-6 relative overflow-hidden">
      {/* Animated background */}
      <AnimatedBackground variant="dots" />
      
      {/* Section header */}
      <div className="text-center mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <DecorativePattern variant="dots" />
          <motion.div 
            className="px-6 py-2 border-2 border-accent-coral/50 rounded-full bg-accent-coral/5"
            whileHover={{ scale: 1.05, borderColor: "hsl(var(--accent-coral))" }}
          >
            <span className="font-medium tracking-widest text-sm bg-gradient-to-r from-accent-coral to-accent-purple bg-clip-text text-transparent">PROJECTS</span>
          </motion.div>
          <div className="flex gap-1">
            <motion.span 
              className="text-accent-teal"
              animate={{ rotate: [0, 180, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >✦</motion.span>
            <motion.span 
              className="text-accent-purple"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >★</motion.span>
            <motion.span 
              className="text-accent-coral"
              animate={{ rotate: [0, -180, -360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >✦</motion.span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-muted-foreground max-w-md mx-auto"
        >
          Featured reels showcasing my best video editing work
        </motion.p>
      </div>

      {/* Decorative patterns */}
      <DecorativePattern 
        variant="x-pattern" 
        className="absolute top-20 right-10 hidden md:block" 
      />
      <DecorativePattern 
        variant="x-pattern" 
        className="absolute bottom-20 left-10 hidden md:block" 
      />

      {/* Video grid */}
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {featuredProjects.map((project, index) => (
            <VideoReel
              key={index}
              videoUrl={project.videoUrl}
              title={project.title}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Instagram handle */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mt-20 relative z-10"
      >
        <span className="font-script text-3xl text-accent-coral">Follow on</span>
        <motion.a
          href="https://www.instagram.com/cruststufff/"
          target="_blank"
          rel="noopener noreferrer"
          className="block text-5xl md:text-7xl font-display font-bold mt-2 hover:text-accent-coral transition-colors"
          whileHover={{ scale: 1.02 }}
        >
          @cruststufff
        </motion.a>
        <DecorativePattern variant="dots" className="justify-center mt-4" />
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
