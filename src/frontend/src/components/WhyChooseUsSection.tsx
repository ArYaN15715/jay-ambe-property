import { Award, MapPin, Shield, Users } from "lucide-react";
import type React from "react";

interface TrustPillar {
  Icon: React.FC<{ size?: number; strokeWidth?: number }>;
  title: string;
  description: string;
}

const PILLARS: TrustPillar[] = [
  {
    Icon: MapPin,
    title: "Local Gandhinagar Experts",
    description:
      "15+ years serving Gandhinagar's property market with deep local knowledge and trusted networks.",
  },
  {
    Icon: Award,
    title: "GIFT City Specialists",
    description:
      "Exclusive access to GIFT City investment opportunities — India's only multi-service SEZ.",
  },
  {
    Icon: Shield,
    title: "Verified Property Listings",
    description:
      "Every listing is personally verified for authenticity, legal clarity, and accurate pricing.",
  },
  {
    Icon: Users,
    title: "End-to-End Deal Support",
    description:
      "From initial search to final closure, we handle paperwork, negotiations, and legalities.",
  },
];

const STAGGER_DELAYS = ["0s", "0.1s", "0.2s", "0.3s"] as const;

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="py-16 sm:py-20 bg-background"
      data-ocid="why_us.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-on-scroll">
          <span
            className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#E53935" }}
          >
            Our Advantage
          </span>
          <h2
            className="font-display font-bold text-3xl sm:text-4xl mb-3"
            style={{ color: "#1A1A1A" }}
          >
            Why Choose Us
          </h2>
          <div className="flex justify-center mb-4">
            <div
              className="w-12 h-1 rounded-full"
              style={{ backgroundColor: "#E53935" }}
            />
          </div>
          <p
            className="font-body text-base max-w-lg mx-auto"
            style={{ color: "#555555" }}
          >
            We bring together deep local expertise, verified listings, and
            end-to-end support — so every deal is stress-free.
          </p>
        </div>

        {/* Pillars Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          data-ocid="why_us.list"
        >
          {PILLARS.map((pillar, i) => (
            <div
              key={pillar.title}
              className="animate-on-scroll bg-card rounded-xl p-6 sm:p-8 shadow-card flex gap-5 transition-smooth group"
              style={{ animationDelay: STAGGER_DELAYS[i] ?? "0s" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 8px 28px rgba(229,57,53,0.12)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(0)";
              }}
              data-ocid={`why_us.item.${i + 1}`}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 transition-smooth group-hover:scale-110"
                style={{
                  backgroundColor: "rgba(229,57,53,0.08)",
                  color: "#E53935",
                }}
              >
                <pillar.Icon size={26} strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <h3
                  className="font-display font-bold text-base mb-2"
                  style={{ color: "#1A1A1A" }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "#555555" }}
                >
                  {pillar.description}
                </p>
                <div
                  className="mt-3 h-0.5 w-8 rounded-full transition-smooth group-hover:w-14"
                  style={{ backgroundColor: "#E53935" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
