import { motion } from "framer-motion";
import { useCursor } from "../hooks/useCursor";

const ROLES = [
  {
    title: "Managing Director, M&A Advisory",
    type: "INVESTMENT BANK",
    location: "NYC",
    comp: "$600K–$900K",
    seniority: "Executive",
  },
  {
    title: "Quant Researcher, Systematic Equities",
    type: "HEDGE FUND",
    location: "London",
    comp: "£250K–£400K",
    seniority: "Senior / Lead",
  },
  {
    title: "VP, Leveraged Finance",
    type: "INVESTMENT BANK",
    location: "Dubai",
    comp: "$350K+",
    seniority: "VP Level",
  },
  {
    title: "Portfolio Manager, Long/Short",
    type: "HEDGE FUND",
    location: "Singapore",
    comp: "$500K+",
    seniority: "Partner Level",
  },
  {
    title: "CFO, Series B Fintech",
    type: "VENTURE CAPITAL",
    location: "SF",
    comp: "$400K + equity",
    seniority: "C-Suite",
  },
  {
    title: "Risk Analyst, Credit",
    type: "ASSET MANAGEMENT",
    location: "Frankfurt",
    comp: "€180K–€250K",
    seniority: "Mid-Senior",
  },
];

export default function RoleCards() {
  const { hoverProps } = useCursor();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="roles"
      style={{
        background: "var(--void)",
        padding: "8rem 1.5rem",
        borderBottom: "1px solid var(--graphite)",
        position: "relative",
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "4rem",
            borderBottom: "1px solid var(--graphite)",
            paddingBottom: "1.5rem",
            flexWrap: "wrap",
            gap: "1.5rem",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
                lineHeight: 1,
                marginBottom: "0.5rem",
              }}
            >
              Live Mandates
            </h2>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--smoke)",
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              ELITE ACTIVE BRIEF SEARCHES
            </p>
          </div>

          {/* Pulsing signal dot */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--signal)",
              letterSpacing: "0.2em",
              padding: "0.4rem 1rem",
              border: "1px solid rgba(0, 212, 170, 0.15)",
              background: "rgba(0, 212, 170, 0.03)",
              borderRadius: "2px",
            }}
            {...hoverProps("REALTIME FEEDS")}
          >
            <span className="pulsing-teal-dot" />
            ⬤ LIVE
          </div>
        </div>

        {/* Roles 3x2 Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "2rem",
          }}
        >
          {ROLES.map((role, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="role-card"
              style={{
                background: "var(--carbon)",
                border: "1px solid var(--graphite)",
                borderRadius: "4px",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "250px",
                position: "relative",
                cursor: "pointer",
                boxShadow: "var(--shadow-subtle)",
                transition: "background-color 0.4s var(--ease-out-expo), border-color 0.4s var(--ease-out-expo)",
              }}
              {...hoverProps("VIEW MANDATE")}
            >
              {/* Card Header: Firm Type & Badge */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1.5rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: "var(--void)",
                    background: "var(--gold)",
                    padding: "0.2rem 0.6rem",
                    borderRadius: "1px",
                    fontWeight: "bold",
                    letterSpacing: "0.08em",
                  }}
                >
                  {role.type}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    color: "var(--smoke)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {role.seniority}
                </span>
              </div>

              {/* Card Body: Title */}
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    color: "var(--ghost)",
                    lineHeight: 1.25,
                    marginBottom: "1rem",
                  }}
                >
                  {role.title}
                </h3>
              </div>

              {/* Card Footer: Specs & Link */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid var(--graphite)",
                  paddingTop: "1rem",
                  marginTop: "auto",
                }}
              >
                {/* Specs */}
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "var(--smoke)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {role.location} &bull; <span style={{ color: "var(--gold)" }}>{role.comp}</span>
                </div>

                {/* Arrow Action */}
                <span
                  className="role-card-arrow"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    color: "var(--gold)",
                    letterSpacing: "0.05em",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    transition: "transform 0.4s var(--ease-out-expo)",
                  }}
                >
                  MANDATE &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .pulsing-teal-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--signal);
          animation: dot-pulse 1.8s infinite ease-in-out;
          display: none; /* replaced symbol */
        }

        @keyframes dot-pulse {
          0% { box-shadow: 0 0 0 0 rgba(0, 212, 170, 0.5); }
          70% { box-shadow: 0 0 0 8px rgba(0, 212, 170, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 212, 170, 0); }
        }

        /* Shimmer sweep & shift on hover */
        .role-card::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent 45%,
            rgba(255, 255, 255, 0.04) 50%,
            transparent 55%
          );
          transform: translate3d(-100%, -100%, 0) rotate(45deg);
          transition: transform 0.75s var(--ease-out-expo);
          pointer-events: none;
        }

        .role-card:hover {
          background-color: var(--graphite) !important;
          border-color: var(--gold) !important;
          box-shadow: var(--shadow-gold-soft);
        }

        .role-card:hover::after {
          transform: translate3d(100%, 100%, 0) rotate(45deg);
        }

        .role-card:hover .role-card-arrow {
          transform: translateX(4px);
          color: var(--gold-glow);
        }

        @media (max-width: 480px) {
          .role-card {
            height: auto !important;
            min-height: 230px;
          }
        }
      `}</style>
    </section>
  );
}
