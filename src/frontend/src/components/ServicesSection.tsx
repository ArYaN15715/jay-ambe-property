import { services } from "@/data";
import { Building2, Home, Key, TrendingUp } from "lucide-react";
import type React from "react";

const ICONS: Record<string, React.ReactNode> = {
  Home: <Home size={28} />,
  Building2: <Building2 size={28} />,
  TrendingUp: <TrendingUp size={28} />,
  Key: <Key size={28} />,
};

const STAGGER_DELAYS = ["0s", "0.1s", "0.2s", "0.3s"] as const;

function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-12">
      <span
        className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-3"
        style={{ color: "#E53935" }}
      >
        {eyebrow}
      </span>
      <h2
        className="font-display font-bold text-3xl sm:text-4xl mb-3"
        style={{ color: "#1A1A1A" }}
      >
        {title}
      </h2>
      {/* Red underline accent */}
      <div className="flex justify-center mb-4">
        <div
          className="w-12 h-1 rounded-full"
          style={{ backgroundColor: "#E53935" }}
        />
      </div>
      {subtitle && (
        <p
          className="font-body text-base max-w-xl mx-auto leading-relaxed"
          style={{ color: "#555555" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export { SectionTitle };

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 sm:py-20"
      style={{ backgroundColor: "#F5F5F5" }}
      data-ocid="services.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-on-scroll">
          <SectionTitle
            eyebrow="What We Offer"
            title="Our Services"
            subtitle="Full-service property advisory — from finding your first home to closing high-value commercial and investment deals."
          />
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-ocid="services.list"
        >
          {services.map((service, i) => (
            <div
              key={service.id}
              className="animate-on-scroll bg-card rounded-xl p-6 shadow-card transition-smooth group cursor-default relative overflow-hidden"
              style={{
                border: "2px solid transparent",
                animationDelay: STAGGER_DELAYS[i] ?? "0s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "#E53935";
                el.style.boxShadow = "0 12px 32px rgba(229,57,53,0.14)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "transparent";
                el.style.boxShadow = "";
                el.style.transform = "translateY(0)";
              }}
              data-ocid={`services.item.${i + 1}`}
            >
              {/* Top red accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 transition-smooth"
                style={{ backgroundColor: "#E53935", opacity: 0 }}
                ref={(el) => {
                  if (!el) return;
                  const parent = el.parentElement;
                  if (!parent) return;
                  parent.addEventListener("mouseenter", () => {
                    el.style.opacity = "1";
                  });
                  parent.addEventListener("mouseleave", () => {
                    el.style.opacity = "0";
                  });
                }}
              />
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-smooth group-hover:scale-110"
                style={{
                  backgroundColor: "rgba(229,57,53,0.08)",
                  color: "#E53935",
                }}
              >
                {ICONS[service.icon]}
              </div>
              <h3
                className="font-display font-bold text-lg mb-2"
                style={{ color: "#1A1A1A" }}
              >
                {service.title}
              </h3>
              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: "#555555" }}
              >
                {service.description}
              </p>
              <div
                className="mt-4 h-0.5 w-8 rounded-full transition-smooth group-hover:w-16"
                style={{ backgroundColor: "#E53935" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
