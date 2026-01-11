import { useRef, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

interface VideoReelProps {
  videoUrl: string;
  title: string;
  index: number;
}

const VideoReel = ({ videoUrl, title, index }: VideoReelProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(false);
  
  const { ref, inView } = useInView({
    threshold: 0.6,
    triggerOnce: false,
  });

  useEffect(() => {
    if (videoRef.current) {
      if (inView) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, [inView]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="relative group"
    >
      {/* Project number */}
      <motion.span 
        className="absolute -left-6 -top-6 text-6xl md:text-7xl font-display font-bold text-foreground/40 dark:text-foreground/40 z-20 select-none opacity-95 drop-shadow-md"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: index * 0.2 }}
      >
        {index + 1}
      </motion.span>

      {/* Phone mockup */}
      <motion.div 
        className="phone-mockup cursor-pointer group"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
        onClick={togglePlay}
        whileHover={{ scale: 1.02, y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="phone-screen relative">
          {/* Dynamic Island / Notch - centered */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 w-24 h-7 bg-black rounded-full flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-foreground/20" />
            <div className="w-3 h-3 rounded-full bg-foreground/10 ring-1 ring-foreground/20" />
          </div>

          <video
            ref={videoRef}
            src={videoUrl}
            loop
            muted={isMuted}
            playsInline
            preload="none"
            className="w-full h-full object-cover"
          />

          {/* Play/Pause overlay */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center bg-black/20"
            initial={false}
            animate={{ opacity: showControls || !isPlaying ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 rounded-full bg-white dark:bg-black flex items-center justify-center shadow-lg ring-1 ring-foreground/10 dark:ring-foreground/20"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-foreground dark:text-white" />
              ) : (
                <Play className="w-6 h-6 text-foreground dark:text-white ml-1" />
              )}
            </motion.button>
          </motion.div>

          {/* Mute button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: showControls ? 1 : 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center z-30"
            onClick={(e) => {
              e.stopPropagation();
              toggleMute();
            }}
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-white" />
            ) : (
              <Volume2 className="w-5 h-5 text-white" />
            )}
          </motion.button>
        </div>
        
        {/* Glow effect on hover */}
        <motion.div 
          className="absolute inset-0 rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: "linear-gradient(135deg, hsl(var(--accent-coral) / 0.2), hsl(var(--accent-purple) / 0.2))",
            filter: "blur(20px)",
            transform: "translateY(10px)",
          }}
        />
      </motion.div>

      {/* Title */}
      <motion.p 
        className="mt-4 text-center font-medium text-sm text-foreground/80"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        {title}
      </motion.p>
    </motion.div>
  );
};

export default VideoReel;
