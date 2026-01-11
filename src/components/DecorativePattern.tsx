import { motion } from "framer-motion";

interface DecorativePatternProps {
  className?: string;
  variant?: "x-pattern" | "dots" | "lines";
}

const DecorativePattern = ({ className = "", variant = "x-pattern" }: DecorativePatternProps) => {
  if (variant === "x-pattern") {
    return (
      <motion.div 
        className={`pattern-x ${className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        × × × × × × ×
      </motion.div>
    );
  }

  if (variant === "dots") {
    return (
      <motion.div 
        className={`flex gap-1 ${className}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="w-2 h-2 bg-foreground rounded-full" />
        <div className="w-2 h-2 bg-foreground rounded-full" />
        <div className="w-2 h-2 bg-foreground rounded-full" />
      </motion.div>
    );
  }

  if (variant === "lines") {
    return (
      <motion.div 
        className={`flex items-center gap-2 ${className}`}
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 0.6 }}
      >
        <div className="h-px bg-foreground/30 flex-1" />
        <div className="h-px bg-foreground/30 flex-1" />
      </motion.div>
    );
  }

  return null;
};

export default DecorativePattern;
