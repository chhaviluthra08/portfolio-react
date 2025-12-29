import { motion, useScroll, useTransform } from "framer-motion";
import "../styles/HowIBuild.css";

export default function HowIBuild() {
  const { scrollYProgress } = useScroll();

  const opacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);
  const y = useTransform(scrollYProgress, [0.2, 0.35], [40, 0]);

  return (
    <motion.section
      className="how-i-build"
      style={{ opacity, y }}
    >
      <h2>How I Build</h2>

      <div className="steps">
        <p><strong>Understand</strong> — problem, constraints, intent</p>
        <p><strong>Design</strong> — flow, clarity, interaction</p>
        <p><strong>Build</strong> — clean, scalable, intentional code</p>
        <p><strong>Refine</strong> — performance, UX, polish</p>
      </div>
    </motion.section>
  );
}
