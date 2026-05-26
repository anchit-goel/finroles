import { useCursor } from "../hooks/useCursor";
import logoImg from "../assets/logo.png";

export default function Footer() {
  const { hoverProps } = useCursor();

  return (
    <footer
      style={{
        background: "var(--void)",
        padding: "6rem 1.5rem 3rem 1.5rem",
        borderTop: "1px solid var(--graphite)",
        position: "relative",
        zIndex: 5,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "4rem",
        }}
      >
        {/* Top Segment */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "3rem",
          }}
        >
          {/* Brand Logo */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
              }}
              {...hoverProps("FINROLES")}
            >
              <img src={logoImg} alt="Finroles Logo" style={{ height: "32px", width: "auto" }} />
            </div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.82rem",
                color: "var(--smoke)",
                maxWidth: "250px",
                lineHeight: 1.5,
              }}
            >
              Private luxury matchmaking platform for Tier-1 financial talent and elite global institutions.
            </p>
          </div>

          {/* Navigation Links */}
          <div
            style={{
              display: "flex",
              gap: "3.5rem",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Portals</span>
              <a href="#home" className="footer-link" {...hoverProps("NAV HOME")}>Overview</a>
              <a href="#process" className="footer-link" {...hoverProps("NAV PROCESS")}>Our Process</a>
              <a href="#roles" className="footer-link" {...hoverProps("NAV ROLES")}>Active Mandates</a>
              <a href="#talent" className="footer-link" {...hoverProps("NAV TALENT")}>Talent Caliber</a>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Sectors</span>
              <span className="footer-static-link">Private Equity</span>
              <span className="footer-static-link">Hedge Funds</span>
              <span className="footer-static-link">Investment Banking</span>
              <span className="footer-static-link">Venture Capital</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Security</span>
              <span className="footer-static-link">Zero-Knowledge Anonymity</span>
              <span className="footer-static-link">FCA Regulated</span>
              <span className="footer-static-link">GDPR Compliant</span>
              <span className="footer-static-link">Secure Brief Vault</span>
            </div>
          </div>

          {/* Socials & Compliance */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", alignItems: "flex-start" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Social Channels</span>
            <div style={{ display: "flex", gap: "1.2rem" }}>
              {/* Twitter SVG */}
              <a href="https://twitter.com" className="social-icon-btn" aria-label="Twitter" {...hoverProps("TWITTER")}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* LinkedIn SVG */}
              <a href="https://linkedin.com" className="social-icon-btn" aria-label="LinkedIn" {...hoverProps("LINKEDIN")}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.375 1.375 0 118 6.875 1.375 1.375 0 016.5 8.25zM19 19h-3v-4.5c0-1.1-.9-2-2-2s-2 .9-2 2V19h-3v-9h3v1.25c.5-.8 1.5-1.25 2.5-1.25 2.2 0 4 1.8 4 4z" />
                </svg>
              </a>
            </div>

            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "var(--smoke)",
                letterSpacing: "0.08em",
                display: "flex",
                flexDirection: "column",
                gap: "0.4rem",
              }}
            >
              <div>FCA Regulated &bull; GDPR Compliant</div>
              <div>Firm Reference: 480194</div>
            </div>
          </div>
        </div>

        {/* Bottom copyright Segment */}
        <div
          style={{
            borderTop: "1px solid var(--graphite)",
            paddingTop: "2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              color: "var(--smoke)",
              letterSpacing: "0.05em",
            }}
          >
            &copy; {new Date().getFullYear()} Finroles Ltd. All rights reserved.
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              color: "var(--smoke)",
              letterSpacing: "0.05em",
              display: "flex",
              gap: "1.5rem",
            }}
          >
            <a href="#privacy" className="footer-sub-link" {...hoverProps("PRIVACY")}>Privacy Policy</a>
            <a href="#terms" className="footer-sub-link" {...hoverProps("TERMS")}>Terms of Engagement</a>
          </span>
        </div>
      </div>

      <style>{`
        .footer-link {
          font-family: var(--font-body);
          font-size: 0.8rem;
          color: var(--mist);
          text-decoration: none;
          transition: var(--transition-fast);
        }

        .footer-link:hover {
          color: var(--gold);
          padding-left: 3px;
        }

        .footer-static-link {
          font-family: var(--font-body);
          font-size: 0.8rem;
          color: var(--smoke);
        }

        .social-icon-btn {
          color: var(--smoke);
          transition: var(--transition-fast);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .social-icon-btn:hover {
          color: var(--gold);
          transform: translateY(-2px);
        }

        .footer-sub-link {
          color: var(--smoke);
          text-decoration: none;
          transition: var(--transition-fast);
        }

        .footer-sub-link:hover {
          color: var(--gold);
        }
      `}</style>
    </footer>
  );
}
