import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import useCountUp from "../hooks/useCountUp";
import { useCursor } from "../hooks/useCursor";

function StatItem({ value, label, startAnimate }) {
  const animatedValue = useCountUp(value, 2200, startAnimate);
  const { hoverProps } = useCursor();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem 1.5rem",
        flex: 1,
        minWidth: "220px",
      }}
      {...hoverProps("AUDITED DATA")}
    >
      {/* Number */}
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.5rem, 4vw, 4rem)",
          color: "var(--gold)",
          lineHeight: 1,
          marginBottom: "0.75rem",
          fontWeight: 400,
          letterSpacing: "-0.01em",
        }}
      >
        {animatedValue}
      </span>
      {/* Label */}
      <span
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--smoke)",
          fontSize: "0.75rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          lineHeight: 1.4,
          maxWidth: "200px",
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function StatsRow() {
  const containerRef = useRef(null);
  const [startAnimate, setStartAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnimate(true);
        }
      },
      { threshold: 0.15 }
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        background: "var(--void)",
        padding: "6rem 1.5rem",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 5,
        position: "relative",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          background: "var(--carbon)",
          border: "1px solid var(--graphite)",
          borderRadius: "4px",
          width: "100%",
          maxWidth: "1200px",
          display: "flex",
          flexWrap: "wrap",
          padding: "1rem 0",
          boxShadow: "var(--shadow-subtle)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Sleek gold top accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "2px",
            background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
          }}
        />

        <StatItem value="12,400+" label="Top Candidates Placed" startAnimate={startAnimate} />
        
        {/* Subtle grid partition lines */}
        <div className="stat-divider" />
        <StatItem value="$380K" label="Avg. Compensation Matched" startAnimate={startAnimate} />
        
        <div className="stat-divider" />
        <StatItem value="94%" label="Retention at 18 months" startAnimate={startAnimate} />
        
        <div className="stat-divider" />
        <StatItem value="48 hrs" label="Avg. Time-to-Shortlist" startAnimate={startAnimate} />
      </motion.div>

      <style>{`
        .stat-divider {
          width: 1px;
          background: var(--graphite);
          margin: 1.5rem 0;
        }

        @media (max-width: 991px) {
          .stat-divider {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
