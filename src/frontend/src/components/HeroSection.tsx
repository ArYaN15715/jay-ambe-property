import { ArrowRight, MapPin, Shield, Star } from "lucide-react";

const TRUST_PILLS = [
  {
    icon: <Star size={12} fill="#FF6B6B" stroke="none" />,
    text: "4.5 Rating on Google",
  },
  { icon: <Shield size={12} />, text: "Local Expert" },
  { icon: <MapPin size={12} />, text: "Verified Listings" },
];

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center overflow-hidden"
      style={{ minHeight: "clamp(70vh, 90vh, 100vh)" }}
      data-ocid="hero.section"
    >
      {/* Background image with slow zoom */}
      <div className="absolute inset-0 hero-zoom-container">
        <img
          src="/assets/generated/hero-gandhinagar.dim_1400x800.jpg"
          alt="Gandhinagar GIFT City skyline"
          className="w-full h-full object-cover hero-zoom-img"
        />
      </div>

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.60) 50%, rgba(0,0,0,0.45) 100%)",
        }}
      />

      {/* Red radial accent — top right decorative blob */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ backgroundColor: "#E53935" }}
      />

      {/* Floating decorative dot accent — bottom left */}
      <div
        className="absolute bottom-16 left-8 w-3 h-3 rounded-full opacity-40 animate-float pointer-events-none"
        style={{ backgroundColor: "#FF6B6B" }}
      />
      <div
        className="absolute bottom-32 left-16 w-2 h-2 rounded-full opacity-25 animate-float pointer-events-none"
        style={{ backgroundColor: "#FF6B6B", animationDelay: "1s" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">
        {/* Location pill */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-body font-semibold mb-6 border animate-on-scroll"
          style={{
            borderColor: "rgba(229,57,53,0.6)",
            color: "#FF6B6B",
            backgroundColor: "rgba(229,57,53,0.12)",
          }}
        >
          <MapPin size={12} />
          GIFT City &amp; Gandhinagar Specialists
        </div>

        {/* Headline */}
        <h1
          className="font-display font-bold text-white mb-5 text-balance leading-tight animate-on-scroll"
          style={{
            fontSize: "clamp(2rem, 5.5vw, 4rem)",
            maxWidth: "720px",
            animationDelay: "0.1s",
          }}
        >
          Find the Right Property. <br className="hidden sm:block" />
          Make the <span style={{ color: "#FF6B6B" }}>Right Investment.</span>
        </h1>

        {/* Red accent line below headline */}
        <div
          className="h-0.5 w-20 rounded-full mb-6 animate-on-scroll"
          style={{
            background: "linear-gradient(to right, #E53935, transparent)",
            animationDelay: "0.2s",
          }}
        />

        {/* Subheadline */}
        <p
          className="font-body text-base sm:text-lg mb-8 leading-relaxed animate-on-scroll"
          style={{
            color: "rgba(255,255,255,0.78)",
            maxWidth: "560px",
            animationDelay: "0.2s",
          }}
        >
          Specialists in GIFT City &amp; Gandhinagar properties for business,
          investment, and living.
        </p>

        {/* Trust badges */}
        <div
          className="flex flex-wrap gap-2 sm:gap-3 mb-10 animate-on-scroll"
          style={{ animationDelay: "0.3s" }}
        >
          {TRUST_PILLS.map((pill) => (
            <div
              key={pill.text}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-body font-medium"
              style={{
                backgroundColor: "rgba(255,255,255,0.10)",
                color: "rgba(255,255,255,0.9)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <span style={{ color: "#FF6B6B" }}>{pill.icon}</span>
              {pill.text}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-3 animate-on-scroll"
          style={{ animationDelay: "0.4s" }}
        >
          <button
            type="button"
            onClick={() => scrollTo("#properties")}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md font-body font-bold text-sm text-white transition-smooth active:scale-95 hover:-translate-y-0.5 hover:shadow-red-glow"
            style={{ backgroundColor: "#C62828" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "#B71C1C";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "#C62828";
            }}
            data-ocid="hero.explore_button"
          >
            Explore Properties
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollTo("#investment")}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md font-body font-semibold text-sm border-2 transition-smooth active:scale-95 hover:-translate-y-0.5"
            style={{ borderColor: "rgba(255,255,255,0.5)", color: "#fff" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#FF6B6B";
              (e.currentTarget as HTMLButtonElement).style.color = "#FF6B6B";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(255,255,255,0.5)";
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
            }}
            data-ocid="hero.investment_button"
          >
            Get Investment Consultation
          </button>
        </div>
      </div>

      <style>{`
        @keyframes heroZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        .hero-zoom-container {
          overflow: hidden;
        }
        .hero-zoom-img {
          animation: heroZoom 12s ease-in-out infinite alternate;
          transform-origin: center center;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-zoom-img { animation: none; }
        }
      `}</style>
    </section>
  );
}
