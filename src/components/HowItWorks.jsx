import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { useCursor } from "../hooks/useCursor";

const STEPS = [
  {
    num: "01",
    title: "Profile & Mandate",
    desc: "We define your core mandate or profile parameters with ultra-fine grain filters, translating culture fit and numeric targets into a highly precise algorithmic search protocol.",
  },
  {
    num: "02",
    title: "AI-Powered Matching",
    desc: "Our neural matchmaking system runs secure deep candidate vector matching, comparing technical performance markers, networks, and track records with live mandates.",
  },
  {
    num: "03",
    title: "Curated Shortlist",
    desc: "Receive an anonymized, curated list of the top 3 matches within 48 hours. No spam, no public postings—only complete confidentiality and institutional alignment.",
  },
];

export default function HowItWorks() {
  const containerRef = useRef(null);
  const { hoverProps } = useCursor();

  // Monitor scroll progress of the timeline section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  return (
    <section
      ref={containerRef}
      id="process"
      style={{
        background: "var(--void)",
        padding: "8rem 1.5rem",
        borderBottom: "1px solid var(--graphite)",
        position: "relative",
        zIndex: 5,
        overflow: "hidden",
      }}
      className="noise-bg"
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          position: "relative",
        }}
      >
        {/* Section Heading */}
        <div style={{ textAlign: "center", marginBottom: "6rem" }}>
          <motion.h2
            initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            whileInView={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
              marginBottom: "1rem",
            }}
          >
            Institutional Pipeline
          </motion.h2>
          <p style={{ fontFamily: "var(--font-mono)", color: "var(--smoke)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            HOW FINROLES DELIVERS EXCELLENCE
          </p>
        </div>

        {/* Diagonal Drawing Connector Line */}
        <div className="svg-connector-container">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              top: "10%",
              left: 0,
              width: "100%",
              height: "75%",
              zIndex: 1,
              pointerEvents: "none",
            }}
          >
            {/* Dark background guideline */}
            <path
              d="M 25,0 L 75,50 L 25,100"
              fill="none"
              stroke="var(--graphite)"
              strokeWidth="0.5"
            />
            {/* Animated gold flow line */}
            <motion.path
              d="M 25,0 L 75,50 L 25,100"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="0.8"
              strokeDasharray="2, 2"
              style={{
                pathLength: scrollYProgress,
              }}
            />
          </svg>
        </div>

        {/* Asymmetric Cards Stack */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6rem",
            position: "relative",
            zIndex: 2,
          }}
        >
          {STEPS.map((step, idx) => {
            // Determine alignment and staggered translations
            const isEven = idx % 2 === 1;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                className={`timeline-row ${isEven ? "timeline-right" : "timeline-left"}`}
                style={{
                  display: "flex",
                  width: "100%",
                  justifyContent: isEven ? "flex-end" : "flex-start",
                }}
              >
                <div
                  className="step-card"
                  style={{
                    width: "48%",
                    background: "var(--carbon)",
                    border: "1px solid var(--graphite)",
                    padding: "2.5rem",
                    borderRadius: "4px",
                    position: "relative",
                    transition: "var(--transition-luxury)",
                    boxShadow: "var(--shadow-subtle)",
                  }}
                  {...hoverProps(`STEP ${step.num}`)}
                >
                  {/* Accent Top Bar */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "3px",
                      backgroundColor: "var(--gold)",
                    }}
                  />

                  {/* Left Border Glow (Active on Hover) */}
                  <div className="hover-border-glow" />

                  {/* Step Number in Monospace */}
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--gold)",
                      fontSize: "0.85rem",
                      letterSpacing: "0.15em",
                      marginBottom: "1rem",
                      fontWeight: 600,
                    }}
                  >
                    {step.num} · MANDATE STAGE
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: "1.6rem",
                      color: "var(--ghost)",
                      fontFamily: "var(--font-display)",
                      marginBottom: "1rem",
                    }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: "0.92rem",
                      color: "var(--mist)",
                      lineHeight: 1.6,
                    }}
                  >
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        .svg-connector-container {
          display: block;
        }

        .step-card:hover {
          transform: translateY(-5px);
          border-color: var(--gold);
          box-shadow: var(--shadow-gold-soft);
        }

        .step-card:hover .hover-border-glow {
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 4px;
          background: var(--gold);
          box-shadow: 0 0 15px var(--gold);
          transition: var(--transition-fast);
        }

        @media (max-width: 768px) {
          .svg-connector-container {
            display: none;
          }
          .step-card {
            width: 100% !important;
          }
          .timeline-row {
            justify-content: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
}
