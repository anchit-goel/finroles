import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useCursor } from "../hooks/useCursor";
import Ticker from "./Ticker";

export default function Hero({ onFindTalent, onBrowseRoles }) {
  const canvasRef = useRef(null);
  const { hoverProps } = useCursor();

  // Staggered word animation
  const headlineWords = "Where Finance's Finest Are Found.".split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Expo-out curve
      },
    },
  };

  // Canvas particle network animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationId;
    let particles = [];
    const maxParticles = 60;
    const connectionDist = 140;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Particle structure
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.35; // Slow drift velocity
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 1.5 + 1; // 1px to 2.5px
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on boundaries
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 82, 204, 0.65)"; // Soft blue accent color
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    // Render loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle grid network lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.18; // Opacity based on closeness
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 82, 204, ${alpha})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      id="home"
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        background: "var(--void)",
        overflow: "hidden",
      }}
      className="noise-bg"
    >
      {/* 3% opacity scanline overlay */}
      <div
        className="scanlines-overlay"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 3,
          background: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%)",
          backgroundSize: "100% 4px",
          opacity: 0.03,
        }}
      />

      {/* Grid overlay for terminal aesthetic */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `
            linear-gradient(to right, rgba(26, 28, 34, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(26, 28, 34, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Performant HTML5 particle canvas */}
      <motion.canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          pointerEvents: "none",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Main Hero Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "0 1.5rem",
          zIndex: 4,
          position: "relative",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Editorial Subtitle Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--gold)",
            fontSize: "0.8rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: "var(--gold)",
              boxShadow: "var(--shadow-gold-soft)",
            }}
          />
          ESTABLISHED SELECTIONS
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            fontSize: "clamp(2.5rem, 5.5vw, 5.5rem)",
            fontFamily: "var(--font-display)",
            color: "var(--ghost)",
            lineHeight: 1.05,
            marginBottom: "1.5rem",
            maxWidth: "950px",
            letterSpacing: "-0.01em",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            columnGap: "0.35em",
          }}
        >
          {headlineWords.map((word, idx) => (
            <motion.span
              key={idx}
              variants={wordVariants}
              style={{ display: "inline-block" }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--mist)",
            fontSize: "clamp(0.95rem, 1.25vw, 1.25rem)",
            maxWidth: "600px",
            marginBottom: "3rem",
            lineHeight: 1.6,
          }}
        >
          Connecting PE, hedge funds, and global banks with the top 1% of financial talent.
        </motion.p>

        {/* Interactive CTA buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "2.5rem",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={onFindTalent}
            className="btn-premium"
            style={{ padding: "0.9rem 2.2rem" }}
            {...hoverProps("REQUEST MANDATE")}
          >
            Find Talent &rarr;
          </button>
          
          <a
            onClick={(e) => {
              e.preventDefault();
              onBrowseRoles();
            }}
            href="#roles"
            className="btn-link"
            style={{ fontSize: "0.85rem" }}
            {...hoverProps("VIEW ROLES")}
          >
            Browse Roles
          </a>
        </motion.div>
      </div>

      {/* Marquee Ticker strip docked at bottom */}
      <Ticker />
    </section>
  );
}
