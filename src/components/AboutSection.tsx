import { motion } from "framer-motion";
import DecorativePattern from "./DecorativePattern";
import profileImage from "@/assets/profile.png";

const AboutSection = () => {
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background gradient orbs */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 rounded-full bg-accent-purple/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-accent-teal/10 blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Browser mockup */}
            <motion.div 
              className="bg-card rounded-xl overflow-hidden shadow-2xl border border-border"
              whileHover={{ y: -10, boxShadow: "0 30px 60px -15px rgba(0,0,0,0.3)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center gap-2 px-4 py-3 bg-muted border-b border-border">
                <motion.div 
                  className="w-3 h-3 rounded-full bg-red-400"
                  whileHover={{ scale: 1.3 }}
                />
                <motion.div 
                  className="w-3 h-3 rounded-full bg-yellow-400"
                  whileHover={{ scale: 1.3 }}
                />
                <motion.div 
                  className="w-3 h-3 rounded-full bg-green-400"
                  whileHover={{ scale: 1.3 }}
                />
                <span className="ml-4 text-xs text-muted-foreground">@cruststufff</span>
              </div>
              <div className="aspect-square rounded-full bg-gradient-to-br from-accent-coral/20 via-accent-purple/20 to-accent-teal/20 flex items-center justify-center overflow-hidden">
                <motion.img
                  src={profileImage}
                  alt="Sandesh profile"
                  className="w-full h-full object-cover rounded-full"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                />
              </div>
            </motion.div>

            {/* Decorative elements */}
            <DecorativePattern variant="x-pattern" className="absolute -top-4 -right-4" />
            
            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-4 -right-4 px-4 py-2 bg-accent-coral text-white rounded-full text-sm font-medium shadow-lg"
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ✨ Creative Editor
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <h2 className="text-4xl md:text-5xl font-display font-bold">ABOUT ME</h2>
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                className="text-2xl text-accent-teal"
              >
                ✦
              </motion.span>
            </div>

            <motion.h3
              whileHover={{ scale: 1.03 }}
              className="text-4xl md:text-6xl font-sans font-black tracking-tight bg-gradient-to-r from-accent-coral via-accent-purple to-accent-teal bg-clip-text text-transparent"
            >
              SANDESH
            </motion.h3>

            <div className="space-y-4 text-foreground/80">
              <motion.p whileHover={{ x: 5 }} className="transition-transform">
                My name is <strong className="text-accent-coral">Sandesh</strong>. I am a <strong className="text-accent-purple">video editor</strong>.
              </motion.p>
              <motion.p whileHover={{ x: 5 }} className="transition-transform">
                I edit short videos like Instagram Reels and YouTube Shorts.
              </motion.p>
              <motion.p whileHover={{ x: 5 }} className="transition-transform">
                I turn raw videos into clean and engaging short videos.
              </motion.p>
              <motion.p whileHover={{ x: 5 }} className="transition-transform">
                I specialize in creating clean and engaging typography edits.
              </motion.p>
              <motion.p whileHover={{ x: 5 }} className="transition-transform">
                I focus on good cuts, clear captions, and smooth flow.
              </motion.p>
              <motion.p whileHover={{ x: 5 }} className="transition-transform">
                I work with creators and help them make videos people like to watch.
              </motion.p>
            </div>

            <DecorativePattern variant="x-pattern" className="mt-8" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
