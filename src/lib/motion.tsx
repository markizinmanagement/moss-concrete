import {
  MotionConfig,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
} from "framer-motion";
import { createContext, useContext, useEffect, useState, type PropsWithChildren } from "react";

interface MotionSettings {
  isCompact: boolean;
  transition: Transition;
  hoverScale: number;
  hoverLift: number;
}

const MotionSettingsContext = createContext<MotionSettings | null>(null);

export const MotionProvider = ({ children }: PropsWithChildren) => {
  const reducedMotion = useReducedMotion();
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const update = () => setIsCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const transition: Transition = reducedMotion
    ? { duration: 0.12, ease: "easeOut" }
    : isCompact
      ? { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
      : { duration: 0.42, ease: [0.22, 1, 0.36, 1] };

  return (
    <MotionConfig reducedMotion="user" transition={transition}>
      <MotionSettingsContext.Provider
        value={{
          isCompact,
          transition,
          hoverScale: isCompact ? 1.008 : 1.018,
          hoverLift: isCompact ? -3 : -4,
        }}
      >
        {children}
      </MotionSettingsContext.Provider>
    </MotionConfig>
  );
};

export const useMotionSettings = () => {
  const context = useContext(MotionSettingsContext);

  if (!context) {
    throw new Error("Motion settings unavailable.");
  }

  return context;
};

interface RevealProps extends PropsWithChildren {
  className?: string;
  delay?: number;
  y?: number;
}

export const Reveal = ({ children, className, delay = 0, y = 32 }: RevealProps) => {
  const { isCompact } = useMotionSettings();

  return (
    <motion.div
      className={className ? `motion-surface ${className}` : "motion-surface"}
      initial={{ opacity: 0, y: isCompact ? y * 0.5 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -10% 0px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
};

export const HoverPanel = ({ children, className, ...props }: HTMLMotionProps<"div">) => {
  const { hoverLift, hoverScale } = useMotionSettings();

  return (
    <motion.div
      className={className ? `motion-surface ${className}` : "motion-surface"}
      whileHover={{ y: hoverLift, scale: hoverScale }}
      whileTap={{ scale: 0.985 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const StaggerGroup = ({ children, className }: PropsWithChildren<{ className?: string }>) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.18 }}
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.05,
          delayChildren: 0.02,
        },
      },
    }}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className }: PropsWithChildren<{ className?: string }>) => (
  <motion.div
    className={className ? `motion-surface ${className}` : "motion-surface"}
    variants={{
      hidden: { opacity: 0, y: 24 },
      show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
      },
    }}
  >
    {children}
  </motion.div>
);
