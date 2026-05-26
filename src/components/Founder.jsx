import { useCursor } from "../hooks/useCursor";
import imgFounder from "../assets/founder_ishant.jpg";

export default function Founder() {
  const { hoverProps } = useCursor();

  return (
    <section
      id="founder"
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
      {/* Absolute decorative ambient elements */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(0, 82, 204, 0.03) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="founder-container">
          
          {/* Left Column: Image Frame with premium custom border and corners */}
          <div className="founder-image-wrapper" {...hoverProps("FOUNDER PORTRAIT")}>
            <div className="founder-frame">
              {/* Luxury gold corner accents */}
              <div className="frame-corner corner-tl" />
              <div className="frame-corner corner-tr" />
              <div className="frame-corner corner-bl" />
              <div className="frame-corner corner-br" />

              <div className="founder-image-container">
                <img
                  src={imgFounder}
                  alt="Founder CA Ishant Goel"
                  className="founder-img"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Bio Copy */}
          <div className="founder-details">
            <div className="founder-badge">
              <span className="gold-dot" />
              LEADERSHIP &amp; VISION
            </div>
            
            <h2 className="founder-name">
              CA Ishant Goel
            </h2>
            
            <div className="founder-title">
              Founder &amp; Managing Director
            </div>

            <div className="founder-bio">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
              </p>
              <p>
                Under Ishant's visionary stewardship, Finroles was established as a private, high-fidelity matchmaking platform for Tier-1 financial talent and elite global institutions. As a Chartered Accountant (CA) with deep expertise in systemic corporate finance, he engineered our proprietary neural search algorithms to translate complex talent vectors into perfect, anonymized placements with absolute market discretion.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>

            {/* Signature & Credentials block */}
            <div className="founder-signature-block">
              <div className="sig-text font-serif">Ishant Goel</div>
              <div className="sig-sub">CA Ishant Goel, FCA</div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .founder-container {
          display: flex;
          align-items: center;
          gap: 5rem;
          text-align: left;
        }

        .founder-image-wrapper {
          flex: 0 0 400px;
          position: relative;
        }

        .founder-frame {
          position: relative;
          padding: 1rem;
          border: 1px solid var(--graphite);
          background: var(--carbon);
          border-radius: 4px;
          box-shadow: var(--shadow-subtle);
          transition: var(--transition-luxury);
        }

        .founder-frame:hover {
          border-color: var(--gold);
          box-shadow: var(--shadow-gold-soft);
        }

        .frame-corner {
          position: absolute;
          width: 10px;
          height: 10px;
          border: 2px solid var(--gold);
          pointer-events: none;
          z-index: 2;
        }

        .corner-tl { top: -2px; left: -2px; border-right: none; border-bottom: none; }
        .corner-tr { top: -2px; right: -2px; border-left: none; border-bottom: none; }
        .corner-bl { bottom: -2px; left: -2px; border-right: none; border-top: none; }
        .corner-br { bottom: -2px; right: -2px; border-left: none; border-top: none; }

        .founder-image-container {
          width: 100%;
          height: 380px;
          overflow: hidden;
          border-radius: 2px;
          border: 1px solid rgba(255,255,255,0.03);
        }

        .founder-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: grayscale(15%);
          transition: transform 0.8s var(--ease-out-expo), filter 0.8s var(--ease-out-expo);
        }

        .founder-frame:hover .founder-img {
          transform: scale(1.03);
          filter: grayscale(0%);
        }

        .founder-details {
          flex: 1;
        }

        .founder-badge {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--gold);
          letter-spacing: 0.2em;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.2rem;
        }

        .gold-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--gold);
          box-shadow: var(--shadow-gold-soft);
        }

        .founder-name {
          font-family: var(--font-display);
          font-size: clamp(2.2rem, 4vw, 3.2rem);
          color: var(--ghost);
          line-height: 1.1;
          margin-bottom: 0.4rem;
        }

        .founder-title {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--smoke);
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 2.2rem;
          border-bottom: 1px solid var(--graphite);
          padding-bottom: 1rem;
        }

        .founder-bio {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .founder-bio p {
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: var(--mist);
          line-height: 1.65;
        }

        .founder-signature-block {
          margin-top: 3rem;
          border-left: 2px solid var(--gold);
          padding-left: 1.5rem;
        }

        .sig-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.2rem;
          font-style: italic;
          color: var(--gold);
          line-height: 1;
          margin-bottom: 0.3rem;
          opacity: 0.9;
        }

        .sig-sub {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--smoke);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        @media (max-width: 991px) {
          .founder-container {
            flex-direction: column;
            gap: 3.5rem;
          }
          .founder-image-wrapper {
            flex: 0 0 auto;
            width: 100%;
            max-width: 420px;
            margin: 0 auto;
          }
          .founder-image-container {
            height: 340px;
          }
        }
      `}</style>
    </section>
  );
}
