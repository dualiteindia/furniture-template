import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(5px)", x: -20 }}
      animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
      exit={{ opacity: 0, filter: "blur(5px)", x: 20 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
