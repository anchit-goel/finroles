import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import StatsRow from "./components/StatsRow";
import HowItWorks from "./components/HowItWorks";
import RoleCards from "./components/RoleCards";
import TalentProfiles from "./components/TalentProfiles";
import Testimonials from "./components/Testimonials";
import CTABand from "./components/CTABand";
import Footer from "./components/Footer";
import Founder from "./components/Founder";
import CursorProvider from "./components/CursorProvider";
import { useCursor } from "./hooks/useCursor";
import logoImg from "./assets/logo.png";

// Import Google Fonts packages directly
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/700.css";

import "./styles/globals.css";

function MainApp() {
  const { hoverProps } = useCursor();
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Modals state
  const [activeModal, setActiveModal] = useState(null); // 'brief', 'register', 'intro', or null
  const [selectedCandidate, setSelectedCandidate] = useState("");
  const [formFeedback, setFormFeedback] = useState("");

  // Track scroll depth to activate glassmorphism on Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle Form Submissions
  const handleBriefSubmit = (e) => {
    e.preventDefault();
    setFormFeedback("Brief securely locked. Our partner relations lead will initiate contact via secure channels.");
    setTimeout(() => {
      setActiveModal(null);
      setFormFeedback("");
    }, 3000);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setFormFeedback("Verification dossier queued. An analyst will verify credentials within 24 hours.");
    setTimeout(() => {
      setActiveModal(null);
      setFormFeedback("");
    }, 3000);
  };

  const handleIntroSubmit = (e) => {
    e.preventDefault();
    setFormFeedback(`Introduction request logged for ${selectedCandidate}. Initializing compliance review.`);
    setTimeout(() => {
      setActiveModal(null);
      setFormFeedback("");
    }, 3000);
  };

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh", backgroundColor: "var(--void)" }}>
      {/* Dynamic Glassmorphism Navbar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 999,
          padding: isScrolled ? "1rem 2rem" : "1.8rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.85)" : "transparent",
          backdropFilter: isScrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: isScrolled ? "blur(12px)" : "none",
          borderBottom: isScrolled ? "1px solid var(--graphite)" : "1px solid transparent",
          transition: "padding 0.4s var(--ease-out-expo), background-color 0.4s var(--ease-out-expo), border-color 0.4s var(--ease-out-expo)",
        }}
      >
        {/* Brand logo */}
        <div
          onClick={() => handleScrollToSection("home")}
          style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
          {...hoverProps("GOTO HOME")}
        >
          <img src={logoImg} alt="Finroles Logo" style={{ height: "30px", width: "auto" }} />
        </div>

        {/* Center Links */}
        <div className="nav-links-container" style={{ display: "flex", gap: "2.5rem" }}>
          <a
            onClick={(e) => { e.preventDefault(); handleScrollToSection("home"); }}
            href="#home"
            className="nav-link-item"
            {...hoverProps("OVERVIEW")}
          >
            Overview
          </a>
          <a
            onClick={(e) => { e.preventDefault(); handleScrollToSection("process"); }}
            href="#process"
            className="nav-link-item"
            {...hoverProps("PIPELINE")}
          >
            Pipeline
          </a>
          <a
            onClick={(e) => { e.preventDefault(); handleScrollToSection("roles"); }}
            href="#roles"
            className="nav-link-item"
            {...hoverProps("MANDATES")}
          >
            Mandates
          </a>
          <a
            onClick={(e) => { e.preventDefault(); handleScrollToSection("talent"); }}
            href="#talent"
            className="nav-link-item"
            {...hoverProps("TALENT")}
          >
            Talent Caliber
          </a>
        </div>

        {/* Right CTA */}
        <div>
          <button
            onClick={() => setActiveModal("brief")}
            className="btn-premium"
            style={{ fontSize: "0.75rem", padding: "0.55rem 1.35rem" }}
            {...hoverProps("POST BRIEF")}
          >
            Submit Brief
          </button>
        </div>
      </motion.nav>

      {/* Main Single Page Scroll */}
      <main>
        <Hero 
          onFindTalent={() => setActiveModal("brief")} 
          onBrowseRoles={() => handleScrollToSection("roles")} 
        />
        <TrustBar />
        <StatsRow />
        <HowItWorks />
        <RoleCards />
        <TalentProfiles 
          onRequestIntro={(id) => {
            setSelectedCandidate(id);
            setActiveModal("intro");
          }} 
        />
        <Founder />
        <Testimonials />
        <CTABand 
          onSubmitBrief={() => setActiveModal("brief")} 
          onRegister={() => setActiveModal("register")} 
        />
      </main>

      <Footer />



      {/* ==================== MODALS IN COOPERATIVE ANTIMATION ==================== */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.25)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              zIndex: 1000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
            }}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 30, stiffness: 350 }}
              className="glass-panel"
              style={{
                width: "100%",
                maxWidth: "520px",
                borderRadius: "4px",
                position: "relative",
                overflow: "hidden",
                border: "1px solid var(--gold)",
                boxShadow: "var(--shadow-gold-soft)",
              }}
            >
              {/* Gold Top line */}
              <div style={{ height: "3px", backgroundColor: "var(--gold)", width: "100%" }} />

              {/* Close Button */}
              <button
                onClick={() => setActiveModal(null)}
                style={{
                  position: "absolute",
                  top: "1.5rem",
                  right: "1.5rem",
                  background: "transparent",
                  border: "none",
                  color: "var(--smoke)",
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  lineHeight: 1,
                }}
                {...hoverProps("CLOSE")}
              >
                &times;
              </button>

              <div style={{ padding: "2.5rem" }}>
                
                {/* SUBMIT BRIEF MODAL */}
                {activeModal === "brief" && (
                  <form onSubmit={handleBriefSubmit}>
                    <h3 style={{ fontSize: "1.8rem", color: "var(--ghost)", marginBottom: "0.5rem" }}>Submit Search Brief</h3>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--gold)", letterSpacing: "0.1em", marginBottom: "2rem" }}>SECURE CRYPTO VAULT ENCRYPTED</p>

                    {formFeedback ? (
                      <div className="feedback-banner success">{formFeedback}</div>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                        <div className="input-group">
                          <label>YOUR NAME / TITLE</label>
                          <input type="text" required placeholder="e.g. Director of Talent" />
                        </div>
                        <div className="input-group">
                          <label>INSTITUTION NAME</label>
                          <input type="text" required placeholder="e.g. Blackstone Private Equity" />
                        </div>
                        <div className="input-group">
                          <label>MANDATE / TARGET TARGET SECTOR</label>
                          <input type="text" required placeholder="e.g. LBO Associate, Consumer Goods" />
                        </div>
                        <div className="input-group">
                          <label>SECURE CORRESPONDENCE EMAIL</label>
                          <input className="validated-input" type="email" required placeholder="e.g. talent@blackstone.com" />
                        </div>

                        <button type="submit" className="btn-premium btn-premium-filled" style={{ width: "100%", marginTop: "1rem", padding: "0.85rem" }} {...hoverProps("LOCK BRIEF")}>
                          Lock Mandate &amp; Submit
                        </button>
                      </div>
                    )}
                  </form>
                )}

                {/* REGISTER CANDIDATE MODAL */}
                {activeModal === "register" && (
                  <form onSubmit={handleRegisterSubmit}>
                    <h3 style={{ fontSize: "1.8rem", color: "var(--ghost)", marginBottom: "0.5rem" }}>Candidate Registration</h3>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--gold)", letterSpacing: "0.1em", marginBottom: "2rem" }}>STRICT DATA ANONYMITY ACCREDITED</p>

                    {formFeedback ? (
                      <div className="feedback-banner success">{formFeedback}</div>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                        <div className="input-group">
                          <label>FULL CREDENTIALS</label>
                          <input type="text" required placeholder="e.g. Harvard MBA / Wharton BS" />
                        </div>
                        <div className="input-group">
                          <label>CURRENT TIER-1 FIRM BACKGROUND</label>
                          <input type="text" required placeholder="e.g. Goldman Sachs Investment Banking" />
                        </div>
                        <div className="input-group">
                          <label>YOE / SECTOR FOCUS</label>
                          <input type="text" required placeholder="e.g. 7 YOE, TMT / Financials" />
                        </div>
                        <div className="input-group">
                          <label>SECURE PRIVATE EMAIL</label>
                          <input className="validated-input" type="email" required placeholder="e.g. financepro@gmail.com" />
                        </div>

                        <button type="submit" className="btn-premium btn-premium-filled" style={{ width: "100%", marginTop: "1rem", padding: "0.85rem" }} {...hoverProps("SEND DOSSIER")}>
                          Submit Dossier
                        </button>
                      </div>
                    )}
                  </form>
                )}

                {/* REQUEST INTRO MODAL */}
                {activeModal === "intro" && (
                  <form onSubmit={handleIntroSubmit}>
                    <h3 style={{ fontSize: "1.8rem", color: "var(--ghost)", marginBottom: "0.5rem" }}>Request Introduction</h3>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--gold)", letterSpacing: "0.1em", marginBottom: "2rem" }}>TARGETING CANDIDATE {selectedCandidate}</p>

                    {formFeedback ? (
                      <div className="feedback-banner success">{formFeedback}</div>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                        <p style={{ fontSize: "0.85rem", color: "var(--mist)", lineHeight: 1.5, marginBottom: "0.5rem" }}>
                          To protect candidate confidentiality, this dossier will stay anonymous until compliance reviews and signs off on your search credentials.
                        </p>
                        <div className="input-group">
                          <label>YOUR NAME / MANDATE TITLE</label>
                          <input type="text" required placeholder="e.g. Principal Partner" />
                        </div>
                        <div className="input-group">
                          <label>VERIFIABLE CORPORATE EMAIL</label>
                          <input className="validated-input" type="email" required placeholder="e.g. partner@multistrat.com" />
                        </div>

                        <button type="submit" className="btn-premium btn-premium-filled" style={{ width: "100%", marginTop: "1rem", padding: "0.85rem" }} {...hoverProps("CONFIRM DISCOVERY")}>
                          Confirm Request
                        </button>
                      </div>
                    )}
                  </form>
                )}

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        /* Navbar Links standard styling */
        .nav-link-item {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--smoke);
          letter-spacing: 0.05em;
          text-transform: uppercase;
          text-decoration: none;
          transition: var(--transition-fast);
          padding: 0.4rem 0;
          position: relative;
        }

        .nav-link-item::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 1px;
          background-color: var(--gold);
          transition: width 0.4s var(--ease-out-expo);
        }

        .nav-link-item:hover::after {
          width: 100%;
        }

        .nav-link-item:hover {
          color: var(--gold-glow);
        }

        /* Responsive Navbar link hides */
        @media (max-width: 860px) {
          .nav-links-container {
            display: none !important;
          }
        }

        /* Modal styling overrides */
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          text-align: left;
        }

        .input-group label {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: var(--smoke);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .input-group input {
          width: 100%;
          background: var(--void);
          border: 1px solid var(--graphite);
          color: var(--ghost);
          font-family: var(--font-body);
          font-size: 0.9rem;
          padding: 0.75rem 1rem;
          border-radius: 2px;
          outline: none;
          transition: var(--transition-fast);
        }

        .input-group input:focus {
          border-color: var(--gold);
          box-shadow: var(--shadow-gold-soft);
        }

        /* Validation UI support from CSS Guidance using :user-invalid */
        .validated-input:user-invalid {
          border-color: var(--danger) !important;
          box-shadow: 0 0 10px rgba(255, 77, 77, 0.25) !important;
        }

        .feedback-banner {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          padding: 1.2rem;
          border-radius: 2px;
          text-align: center;
          margin: 1.5rem 0;
          letter-spacing: 0.02em;
          line-height: 1.5;
        }

        .feedback-banner.success {
          background: rgba(0, 212, 170, 0.08);
          border: 1px solid var(--signal);
          color: var(--signal);
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <CursorProvider>
      <MainApp />
    </CursorProvider>
  );
}
