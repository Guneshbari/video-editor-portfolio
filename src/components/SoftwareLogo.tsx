import { motion } from "framer-motion";

interface SoftwareLogoProps {
  name: string;
  icon: React.ReactNode;
  bgColor: string;
  delay?: number;
}

const SoftwareLogo = ({ name, icon, bgColor, delay = 0 }: SoftwareLogoProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.15, y: -5 }}
      viewport={{ once: true }}
      className="flex flex-col items-center gap-2"
    >
      <div 
        className="software-logo bg-transparent shadow-none"
      >
        {icon}
      </div>
      <span className="text-xs font-medium text-muted-foreground text-center w-16 leading-tight">{name}</span>
    </motion.div>
  );
};

export default SoftwareLogo;
