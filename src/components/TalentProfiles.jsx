import { useCursor } from "../hooks/useCursor";
import imgA7741 from "../assets/talent_a7741.png";
import imgQ4209 from "../assets/talent_q4209.png";
import imgC9104 from "../assets/talent_c9104.png";

const CANDIDATES = [
  {
    id: "#A-7741",
    edu: "Harvard MBA",
    yoe: "9 YOE",
    history: "Ex-Goldman Sachs VP",
    sector: "TMT Investment Banking",
    avail: "Q3 2025",
    target: "Managing Director / Head of M&A",
    bio: "Elite M&A strategist with a track record of executing $10B+ in cross-border TMT transactions. Specialized in high-growth tech consolidations and leveraged buyouts.",
    topSkills: ["M&A Strategy", "LBO Modeling", "TMT Dealmaking"],
    image: imgA7741,
  },
  {
    id: "#Q-4209",
    edu: "Princeton PhD, Math",
    yoe: "6 YOE",
    history: "Ex-Citadel Lead Quant",
    sector: "Systematic Equities / HFT",
    avail: "Immediate",
    target: "PM / Head of Research",
    bio: "Pioneered proprietary execution algorithms and neural network strategies for high-frequency equity trading, consistently yielding top-quartile Sharpe ratios.",
    topSkills: ["HFT Algorithmic Trading", "Machine Learning", "Quantitative Research"],
    image: imgQ4209,
  },
  {
    id: "#C-9104",
    edu: "Wharton School, BS",
    yoe: "15 YOE",
    history: "Ex-KKR Director / Partner",
    sector: "Large Cap Private Equity",
    avail: "Q1 2026",
    target: "Managing Director / Partner",
    bio: "Veteran private equity partner expert in post-acquisition operational transformations, capital restructuring, and maximizing enterprise value in consumer portfolios.",
    topSkills: ["Private Equity", "Operational Scaling", "Leveraged Buyouts"],
    image: imgC9104,
  },
];

export default function TalentProfiles({ onRequestIntro }) {
  const { hoverProps } = useCursor();

  return (
    <section
      id="talent"
      style={{
        background: "var(--void)",
        padding: "8rem 1.5rem",
        borderBottom: "1px solid var(--graphite)",
        position: "relative",
        zIndex: 5,
      }}
      className="noise-bg"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
              marginBottom: "1rem",
            }}
          >
            The Caliber We Represent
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
            ANONYMIZED CREDENTIALED DOSSIERS
          </p>
        </div>

        {/* Dynamic Static Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "2.5rem",
          }}
        >
          {CANDIDATES.map((candidate, idx) => (
            <div
              key={idx}
              className="talent-card"
              style={{
                background: "var(--carbon)",
                border: "1px solid var(--graphite)",
                borderRadius: "4px",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                transition: "var(--transition-luxury)",
                boxShadow: "var(--shadow-subtle)",
                overflow: "hidden"
              }}
              {...hoverProps(`DOSSIER ${candidate.id}`)}
            >
              {/* Gold top accent line */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "3px",
                  backgroundColor: "var(--gold)"
                }}
              />

              {/* Card Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--graphite)", paddingBottom: "1rem", marginBottom: "1.5rem" }}>
                <span className="candidate-id-badge">CANDIDATE {candidate.id}</span>
                <span className="live-status-pill">VERIFIED</span>
              </div>

              {/* Candidate Info Block with Image */}
              <div style={{ display: "flex", gap: "1.2rem", alignItems: "center", marginBottom: "1.5rem" }}>
                {/* Profile Image */}
                <div style={{ width: "90px", height: "90px", borderRadius: "4px", overflow: "hidden", border: "1px solid var(--gold)", flexShrink: 0, boxShadow: "var(--shadow-gold-soft)" }}>
                  <img src={candidate.image} alt={`Candidate ${candidate.id}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>

                {/* Main Specs */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.25rem", textAlign: "left" }}>
                  <div style={{ fontSize: "1.1rem", fontFamily: "var(--font-display)", color: "var(--ghost)", fontWeight: "bold" }}>
                    {candidate.edu}
                  </div>
                  <div style={{ fontSize: "0.85rem", fontFamily: "var(--font-mono)", color: "var(--gold)", letterSpacing: "0.02em" }}>
                    {candidate.target}
                  </div>
                  <div style={{ fontSize: "0.78rem", fontFamily: "var(--font-body)", color: "var(--smoke)" }}>
                    {candidate.history} &bull; {candidate.yoe}
                  </div>
                </div>
              </div>

              {/* Bio Block */}
              <div style={{ textAlign: "left", marginBottom: "1.5rem" }}>
                <p style={{ fontSize: "0.88rem", color: "var(--mist)", lineHeight: "1.5", fontStyle: "italic" }}>
                  &ldquo;{candidate.bio}&rdquo;
                </p>
              </div>

              {/* Specs Table Block */}
              <div style={{ background: "var(--void)", padding: "1rem", borderRadius: "2px", border: "1px solid var(--graphite)", textAlign: "left", marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                  <span className="spec-label">Domain Focus</span>
                  <span className="spec-val font-mono">{candidate.sector}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="spec-label">Availability</span>
                  <span className="spec-val font-mono" style={{ color: "var(--gold)" }}>{candidate.avail}</span>
                </div>
              </div>

              {/* 3 Top Skills Badges */}
              <div style={{ textAlign: "left", marginBottom: "1.8rem" }}>
                <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "var(--smoke)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.6rem" }}>
                  Core Competencies
                </div>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {candidate.topSkills.map((skill, sIdx) => (
                    <span key={sIdx} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Request Intro Button */}
              <button
                onClick={() => onRequestIntro(candidate.id)}
                className="btn-premium btn-premium-filled"
                style={{ width: "100%", padding: "0.85rem", fontSize: "0.8rem", marginTop: "auto" }}
                {...hoverProps("REQUEST INTRO")}
              >
                Request Introduction
              </button>

            </div>
          ))}
        </div>
      </div>

      <style>{`
        .talent-card:hover {
          border-color: var(--gold) !important;
          box-shadow: var(--shadow-gold-soft);
          transform: translateY(-4px);
        }

        .candidate-id-badge {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--ghost);
          letter-spacing: 0.1em;
          font-weight: 600;
        }

        .live-status-pill {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          color: var(--smoke);
          letter-spacing: 0.05em;
          border: 1px solid var(--graphite);
          padding: 0.1rem 0.5rem;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.02);
        }

        .spec-label {
          font-family: var(--font-mono);
          color: var(--smoke);
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .spec-val {
          color: var(--ghost);
          font-size: 0.82rem;
        }

        .font-mono {
          font-family: var(--font-mono);
        }

        .skill-pill {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          color: var(--gold);
          border: 1px solid rgba(0, 82, 204, 0.3);
          background: rgba(0, 82, 204, 0.03);
          padding: 0.25rem 0.65rem;
          border-radius: 2px;
          letter-spacing: 0.02em;
          transition: var(--transition-fast);
        }

        .skill-pill:hover {
          border-color: var(--gold);
          background: rgba(0, 82, 204, 0.08);
        }
      `}</style>
    </section>
  );
}
