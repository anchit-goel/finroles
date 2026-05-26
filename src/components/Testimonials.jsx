import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCursor } from "../hooks/useCursor";

const TESTIMONIALS = [
  {
    quote: "Finroles is the first platform that truly understands discretion at the partner level. We filled our Head of Equity Research mandate in 4 days with absolutely zero market noise.",
    author: "Managing Partner",
    firm: "Multistrat Hedge Fund ($8B AUM)",
  },
  {
    quote: "The quality of talent is peerless. Every anonymized dossier presented had elite Tier-1 banking or top-quartile PE backgrounds and had undergone exhaustive verification.",
    author: "Head of Talent Acquisition",
    firm: "Large Cap Private Equity Firm",
  },
  {
    quote: "As a senior quant researcher, my privacy is paramount. Finroles mapped me to three perfect managing mandates without broadcasting my profile to the street.",
    author: "Lead Portfolio Manager",
    firm: "Systematic Equities Fund",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { hoverProps } = useCursor();

  // Auto-rotating timer (5s interval)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.4, ease: "easeIn" } },
  };

  return (
    <section
      id="testimonials"
      style={{
        background: "var(--void)",
        padding: "9rem 1.5rem",
        borderBottom: "1px solid var(--graphite)",
        position: "relative",
        zIndex: 5,
        overflow: "hidden",
      }}
      className="noise-bg"
    >
      {/* Decorative Large Ambient Gold Quote Mark */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "var(--font-display)",
          fontSize: "clamp(12rem, 25vw, 24rem)",
          color: "rgba(0, 82, 204, 0.025)",
          fontWeight: 800,
          zIndex: 1,
          pointerEvents: "none",
          lineHeight: 0.8,
          select: "none",
        }}
      >
        “
      </div>

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          minHeight: "260px",
          justifyContent: "center",
        }}
        {...hoverProps("REVIEWS")}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}
          >
            {/* Quote Text */}
            <blockquote>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.5rem, 2.5vw, 2.3rem)",
                  color: "var(--ghost)",
                  fontStyle: "italic",
                  lineHeight: 1.45,
                  fontWeight: 300,
                  letterSpacing: "-0.01em",
                }}
              >
                &ldquo;{TESTIMONIALS[activeIndex].quote}&rdquo;
              </p>
            </blockquote>

            {/* Quote Author Details */}
            <cite
              style={{
                fontStyle: "normal",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.85rem",
                  color: "var(--gold)",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  fontWeight: "bold",
                }}
              >
                {TESTIMONIALS[activeIndex].author}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "var(--smoke)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                {TESTIMONIALS[activeIndex].firm}
              </span>
            </cite>
          </motion.div>
        </AnimatePresence>

        {/* Minimal Navigation Dots */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.8rem",
            marginTop: "4.5rem",
          }}
        >
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: index === activeIndex ? "var(--gold)" : "var(--graphite)",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "background-color 0.4s var(--ease-out-expo)",
                boxShadow: index === activeIndex ? "var(--shadow-gold-soft)" : "none",
              }}
              aria-label={`Show testimonial ${index + 1}`}
              {...hoverProps(`QUOTE ${index + 1}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
