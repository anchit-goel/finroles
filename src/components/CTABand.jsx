import { motion } from "framer-motion";
import { useCursor } from "../hooks/useCursor";

export default function CTABand({ onSubmitBrief, onRegister }) {
  const { hoverProps } = useCursor();

  return (
    <section
      style={{
        background: "linear-gradient(135deg, #f0f7ff 0%, #b3d9ff 100%)",
        color: "#000000",
        padding: "8rem 1.5rem",
        position: "relative",
        overflow: "hidden",
        zIndex: 5,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Geometric Wireframe/Mesh Line Overlay */}
      <svg
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          opacity: 0.12,
          pointerEvents: "none",
        }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="20" x2="100" y2="80" stroke="#0052cc" strokeWidth="0.25" />
        <line x1="0" y1="80" x2="100" y2="20" stroke="#0052cc" strokeWidth="0.25" />
        <line x1="30" y1="0" x2="30" y2="100" stroke="#0052cc" strokeWidth="0.25" />
        <line x1="70" y1="0" x2="70" y2="100" stroke="#0052cc" strokeWidth="0.25" />
        <circle cx="30" cy="50" r="15" fill="none" stroke="#0052cc" strokeWidth="0.2" />
        <circle cx="70" cy="50" r="15" fill="none" stroke="#0052cc" strokeWidth="0.2" />
      </svg>

      <div
        style={{
          maxWidth: "1000px",
          textAlign: "center",
          zIndex: 2,
          position: "relative",
        }}
      >
        {/* Editorial Subhead */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginBottom: "2rem",
            fontWeight: "bold",
            color: "#000000",
          }}
        >
          EXCLUSIVE ENGAGEMENTS ONLY
        </motion.div>

        {/* Large Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          style={{
            color: "#000000",
            fontSize: "clamp(2.5rem, 5.5vw, 4.8rem)",
            fontFamily: "var(--font-display)",
            fontWeight: 400,
            lineHeight: 1.1,
            marginBottom: "3.5rem",
            maxWidth: "850px",
          }}
        >
          Your Next Hire Starts Here.
        </motion.h2>

        {/* Dual Actions */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2.5rem",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <button
            onClick={onSubmitBrief}
            className="cta-blue-btn btn-filled"
            style={{
              padding: "1rem 2.2rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              background: "#000000",
              color: "#ffffff",
              border: "1px solid #000000",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "600",
              transition: "var(--transition-luxury)",
            }}
            {...hoverProps("POST BRIEF")}
          >
            Submit a Search Brief
          </button>
          
          <button
            onClick={onRegister}
            className="cta-blue-btn btn-outline"
            style={{
              padding: "1rem 2.2rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              background: "transparent",
              color: "#000000",
              border: "1px solid #000000",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "600",
              transition: "var(--transition-luxury)",
            }}
            {...hoverProps("APPLY ENTRY")}
          >
            Register as a Candidate &rarr;
          </button>
        </motion.div>
      </div>

      <style>{`
        .cta-blue-btn.btn-filled:hover {
          background: #0052cc;
          border-color: #0052cc;
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(0, 82, 204, 0.25);
        }

        .cta-blue-btn.btn-outline:hover {
          background: #0052cc;
          border-color: #0052cc;
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(0, 82, 204, 0.25);
        }
      `}</style>
    </section>
  );
}
