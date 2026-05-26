import { useCursor } from "../hooks/useCursor";

const TICKER_ITEMS = [
  "Goldman Sachs · 3 hires this week",
  "Senior Analyst, Fixed Income · $240K",
  "Blackstone · Now Hiring",
  "JP Morgan · 12 open roles",
  "Citadel · Quantitative Portfolio Manager · $500K Base",
  "KKR · Private Equity Associate · NYC",
  "Two Sigma · Machine Learning Lead · $380K",
  "CFO · Series B Fintech · SF · Placed"
];

export default function Ticker() {
  const { hoverProps } = useCursor();
  // Repeat the items list to ensure seamless endless scroll
  const marqueeContent = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].join("  ·  ");

  return (
    <div 
      className="ticker-container"
      style={{
        width: "100%",
        overflow: "hidden",
        borderTop: "1px solid var(--graphite)",
        borderBottom: "1px solid var(--graphite)",
        background: "var(--carbon)",
        padding: "0.85rem 0",
        position: "relative",
        zIndex: 10,
      }}
      {...hoverProps("LIVE DATA")}
    >
      {/* Subtle ticker left/right fade gradients */}
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: "100px",
        height: "100%",
        background: "linear-gradient(to right, var(--void), transparent)",
        zIndex: 2,
        pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: "100px",
        height: "100%",
        background: "linear-gradient(to left, var(--void), transparent)",
        zIndex: 2,
        pointerEvents: "none"
      }} />

      <div className="ticker-track">
        <span className="ticker-text">{marqueeContent}</span>
      </div>

      <style>{`
        .ticker-track {
          display: flex;
          white-space: nowrap;
          width: max-content;
        }

        .ticker-text {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--gold);
          text-transform: uppercase;
          letter-spacing: 0.15em;
          padding-left: 2rem;
          animation: marquee-scroll 45s linear infinite;
        }

        @keyframes marquee-scroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-33.333%, 0, 0);
          }
        }
      `}</style>
    </div>
  );
}
