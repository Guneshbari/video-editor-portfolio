import { motion } from "framer-motion";
import DecorativePattern from "./DecorativePattern";
import AnimatedBackground from "./AnimatedBackground";

const HeroSection = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };
  
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Animated background */}
      <AnimatedBackground variant="gradient" />
      
      {/* Floating decorative shapes */}
      <motion.div
        className="absolute top-20 left-[15%] w-20 h-20 rounded-full border-2 border-accent-coral/30"
        animate={{ y: [-10, 10, -10], rotate: [0, 180, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 right-[20%] w-12 h-12 bg-accent-teal/20 rounded-lg"
        animate={{ y: [10, -10, 10], rotate: [0, -90, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 left-[25%] w-8 h-8 bg-accent-purple/20 rotate-45"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-40 right-[15%] w-16 h-16 rounded-full border border-accent-gold/40"
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Background decorative patterns */}
      <DecorativePattern variant="x-pattern" className="absolute top-10 left-10 opacity-50" />
      <DecorativePattern variant="x-pattern" className="absolute top-10 right-10 opacity-50" />
      <DecorativePattern variant="x-pattern" className="absolute bottom-20 left-20 opacity-50" />
      <DecorativePattern variant="x-pattern" className="absolute bottom-20 right-20 opacity-50" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 text-sm text-muted-foreground mb-8 z-10"
      >
        <motion.span 
          className="px-3 py-1 rounded-full bg-accent-coral/10 text-accent-coral"
          whileHover={{ scale: 1.05 }}
        >
          Creative Portfolio
        </motion.span>
        <span>→</span>
        <span className="font-medium text-foreground">VIDEO EDITOR</span>
      </motion.div>

      {/* Main title */}
      <div className="text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-script text-4xl md:text-6xl text-accent-coral block mb-2"
        >
          Hey, I'm
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-9xl font-display font-bold tracking-tight relative"
        >
          <span className="relative">
            cruststufff
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-accent-coral via-accent-purple to-accent-teal opacity-30 rounded-full blur-sm"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            />
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-md mx-auto"
        >
          Crafting scroll-stopping <span className="text-accent-teal font-medium">reels</span> & <span className="text-accent-purple font-medium">shorts</span> that captivate audiences
        </motion.p>

      </div>

      {/* Decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 z-10"
      >
        <DecorativePattern variant="dots" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-end gap-2 z-10"
      >
        <span className="text-xs text-muted-foreground tracking-widest">cruststufff@gmail.com</span>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-10 left-0 right-0 flex justify-center cursor-pointer z-10"
        onClick={scrollToProjects}
        whileHover={{ scale: 1.1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground">Scroll to explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-foreground/50 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
