import { motion } from "framer-motion";
import { Instagram, Phone, Mail } from "lucide-react";
import DecorativePattern from "./DecorativePattern";

const contactLinks = [
  {
    icon: <Instagram className="w-5 h-5" />,
    label: "@cruststufff",
    href: "https://www.instagram.com/cruststufff/",
    bgClass: "gradient-instagram",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    label: "+91 99679 85951",
    href: "tel:+919967985951",
    bgClass: "bg-foreground",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    label: "cruststufff@gmail.com",
    href: "mailto:cruststufff@gmail.com",
    bgClass: "bg-foreground",
  },
];

const ContactSection = () => {
  return (
    <section className="pt-20 pb-32 md:pb-40 px-6 bg-secondary/50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--accent-coral)/0.08),transparent_50%),radial-gradient(circle_at_70%_80%,hsl(var(--accent-purple)/0.08),transparent_50%)]" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Decorative patterns */}
        <DecorativePattern variant="x-pattern" className="absolute top-10 left-10" />
        <DecorativePattern variant="x-pattern" className="absolute top-10 right-10" />

        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-script text-4xl md:text-5xl text-accent-coral block"
          >
            Let's work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-display font-bold tracking-tight"
          >
            TOGETHER
          </motion.h2>
        </div>

        <div className="grid gap-16">
          <div className="mx-auto max-w-md">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-xl font-display font-bold mb-6 text-center"
            >
              Get in Touch
            </motion.h3>
            <div className="space-y-4">
              {contactLinks.map((link, index) => {
                const isInstagram = link.href?.includes("instagram.com");
                return isInstagram ? (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:border-accent-coral/50 hover:shadow-lg hover:shadow-accent-coral/10 transition-all"
                  >
                    <motion.div 
                      className={`w-10 h-10 rounded-full ${link.bgClass} flex items-center justify-center text-white dark:text-black`}
                      whileHover={{ rotate: 10, scale: 1.1 }}
                    >
                      {link.icon}
                    </motion.div>
                    <span className="font-medium">{link.label}</span>
                  </motion.a>
                ) : (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 0 }}
                    className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border transition-all cursor-default"
                  >
                    <motion.div 
                      className={`w-10 h-10 rounded-full ${link.bgClass} flex items-center justify-center text-white dark:text-black`}
                    >
                      {link.icon}
                    </motion.div>
                    <span className="font-medium">{link.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Thank you */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="flex items-center justify-center gap-8 mb-4">
            <motion.div 
              className="h-px w-20 bg-gradient-to-r from-transparent to-accent-coral/50" 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8 }}
            />
            <motion.h3 
              className="text-2xl md:text-3xl font-display font-bold tracking-widest bg-gradient-to-r from-accent-coral via-accent-purple to-accent-teal bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              THANK YOU
            </motion.h3>
            <motion.div 
              className="h-px w-20 bg-gradient-to-l from-transparent to-accent-teal/50" 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8 }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
