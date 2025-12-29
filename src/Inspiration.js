import { useState, useEffect } from "react";
import Masonry from "react-masonry-css";
import inspirationData from "./data/inspirationData";
import "./Inspiration.css";
import "./styles/InfoModal.css"
import { FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function Inspiration() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const breakpoints = { default: 4, 1200: 3, 800: 2, 500: 1 };

  return (
    <section className="inspiration-section">
      <h2 className="inspiration-title">Visual Overthinking</h2>

      {/* Image Grid */}
      <Masonry
        breakpointCols={breakpoints}
        className="masonry-grid"
        columnClassName="masonry-grid_column"
      >
        {inspirationData.map((item, i) => (
          <div
            className="visual-card"
            key={i}
            onClick={() => setSelected(item)}
          >
            <img src={item.img} alt={item.title} loading="lazy" />
            <AnimatePresence>
              {selected === i && (
                <motion.div
                  className="overlay"
                  
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { staggerChildren: 0.15, delayChildren: 0.05 },
        },
      }}
    >
      <motion.h3
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        {item.title}
      </motion.h3>
      <motion.p
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        {item.description}
      </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </Masonry>

      {/* Modal */}
      {selected && (
        <div className="visual-modal" onClick={() => setSelected(null)}>
          <div
            className="visual-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selected.img} alt={selected.title} />
            <button className="close-btn" onClick={() => setSelected(null)}><FiX/></button>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
          </div>
        </div>
      )}
    </section>
  );
}
