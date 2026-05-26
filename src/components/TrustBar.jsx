import { motion } from "framer-motion";
import { useCursor } from "../hooks/useCursor";

const FIRMS = [
  "Blackstone",
  "KKR",
  "Citadel",
  "Two Sigma",
  "Morgan Stanley",
  "Bridgewater"
];

export default function TrustBar() {
  const { hoverProps } = useCursor();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      style={{
        background: "var(--void)",
        padding: "4rem 1.5rem",
        borderBottom: "1px solid var(--graphite)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 5,
      }}
    >
      {/* Label */}
      <h2
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--smoke)",
          fontSize: "0.7rem",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          marginBottom: "2.5rem",
          textAlign: "center",
          fontWeight: 400,
        }}
      >
        TRUSTED BY LEADING GLOBAL INSTITUTIONS
      </h2>

      {/* Horizontal Firms List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "1.5rem",
          flexWrap: "wrap",
          maxWidth: "1200px",
          width: "100%",
        }}
      >
        {FIRMS.map((firm, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            style={{
              padding: "1rem 2.2rem",
              border: "1px solid var(--graphite)",
              borderRadius: "2px",
              background: "var(--carbon)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: "160px",
              height: "50px",
              cursor: "default",
              transition: "border-color 0.4s var(--ease-out-expo), background-color 0.4s var(--ease-out-expo)",
            }}
            whileHover={{
              borderColor: "var(--gold)",
              backgroundColor: "rgba(0, 82, 204, 0.03)",
            }}
            {...hoverProps("FIRM CLIENT")}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--mist)",
                fontSize: "1.1rem",
                letterSpacing: "0.05em",
                fontWeight: 300,
              }}
            >
              {firm}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
