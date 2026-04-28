import { ArrowRight, CheckCircle2, TrendingUp } from "lucide-react";

const KEY_POINTS = [
  "GIFT City offers India's only multi-service SEZ with unmatched ROI potential and tax benefits",
  "Gandhinagar's fastest-growing real estate market with 40%+ appreciation in 5 years",
  "Commercial and residential opportunities from ₹30L to ₹5Cr — curated by our specialists",
];

const STATS = [
  { value: "500+", label: "Properties Listed" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "GIFT City", label: "Direct Access" },
];

export function InvestmentSection() {
  return (
    <section
      id="investment"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #1A1A1A 0%, #2D0000 60%, #C62828 100%)",
      }}
      data-ocid="investment.section"
    >
      {/* Decorative red blob top-right */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ backgroundColor: "#E53935" }}
      />
      {/* Decorative dark blob bottom-left */}
      <div
        className="absolute bottom-0 left-[-100px] w-[400px] h-[400px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ backgroundColor: "#FF6B6B" }}
      />

      {/* Decorative floating dots */}
      <div
        className="absolute top-20 left-10 w-2 h-2 rounded-full opacity-30 animate-float pointer-events-none"
        style={{ backgroundColor: "#FF6B6B" }}
      />
      <div
        className="absolute bottom-24 right-16 w-3 h-3 rounded-full opacity-20 animate-float pointer-events-none"
        style={{ backgroundColor: "#FF6B6B", animationDelay: "1.5s" }}
      />

      {/* Main content */}
      <div className="relative z-10 py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="animate-on-scroll">
            <span
              className="inline-flex items-center gap-2 text-xs font-body font-semibold tracking-widest uppercase mb-4"
              style={{ color: "#FF6B6B" }}
            >
              <TrendingUp size={14} />
              Investment Opportunity
            </span>
            <h2
              className="font-display font-bold text-white mb-5 text-balance leading-tight"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
            >
              Looking to Invest in{" "}
              <span style={{ color: "#FF6B6B" }}>GIFT City</span> or
              Gandhinagar?
            </h2>
            <p
              className="font-body mb-8 leading-relaxed"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              Gujarat's flagship smart city is one of India's fastest growing
              investment corridors. Our advisors help you identify the right
              asset, at the right price, at the right time.
            </p>

            <ul className="space-y-4 mb-8">
              {KEY_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="shrink-0 mt-0.5"
                    style={{ color: "#FF6B6B" }}
                  />
                  <span
                    className="font-body text-sm leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.82)" }}
                  >
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md font-body font-bold text-sm text-white transition-smooth active:scale-95 hover:-translate-y-0.5 hover:shadow-red-glow"
              style={{
                backgroundColor: "#C62828",
                border: "2px solid rgba(255,255,255,0.2)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "#B71C1C";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "#C62828";
              }}
              data-ocid="investment.get_advice_button"
            >
              Get Investment Advice
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Right Stats */}
          <div
            className="grid grid-cols-2 gap-4 animate-on-scroll"
            style={{ animationDelay: "0.2s" }}
          >
            {[
              {
                value: "25–40%",
                label: "ROI Potential",
                sub: "GIFT City commercial",
              },
              {
                value: "₹85L+",
                label: "Starting Investment",
                sub: "GIFT City office",
              },
              {
                value: "3–5x",
                label: "Appreciation",
                sub: "in 5 years (Sector 9)",
              },
              {
                value: "Zero Tax",
                label: "Business Benefit",
                sub: "SEZ advantages",
              },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="rounded-xl p-5 transition-smooth hover:-translate-y-1 cursor-default"
                style={{
                  backgroundColor: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(229,57,53,0.25)",
                }}
                data-ocid={`investment.stat.${i + 1}`}
              >
                <div
                  className="font-display font-bold text-2xl mb-1"
                  style={{ color: "#FF6B6B" }}
                >
                  {stat.value}
                </div>
                <div className="font-body font-semibold text-sm text-white mb-0.5">
                  {stat.label}
                </div>
                <div
                  className="font-body text-xs"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Statistics strip */}
      <div className="border-t" style={{ borderColor: "rgba(229,57,53,0.2)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {STATS.map((s, i) => (
              <div key={s.label} data-ocid={`investment.strip_stat.${i + 1}`}>
                <div
                  className="font-display font-bold text-2xl sm:text-3xl mb-0.5"
                  style={{ color: "#FF6B6B" }}
                >
                  {s.value}
                </div>
                <div
                  className="font-body text-xs sm:text-sm font-medium"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
