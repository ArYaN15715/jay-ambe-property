import { processSteps } from "@/data";
import { ClipboardList, FileSearch, Handshake, Home } from "lucide-react";
import type React from "react";

const STEP_ICONS: React.ReactNode[] = [
  <ClipboardList key="step-1" size={22} strokeWidth={1.8} />,
  <FileSearch key="step-2" size={22} strokeWidth={1.8} />,
  <Home key="step-3" size={22} strokeWidth={1.8} />,
  <Handshake key="step-4" size={22} strokeWidth={1.8} />,
];

const STAGGER_DELAYS = ["0s", "0.1s", "0.2s", "0.3s"] as const;

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-16 sm:py-20 bg-background"
      data-ocid="process.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 animate-on-scroll">
          <span
            className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#E53935" }}
          >
            Simple &amp; Transparent
          </span>
          <h2
            className="font-display font-bold text-3xl sm:text-4xl mb-3"
            style={{ color: "#1A1A1A" }}
          >
            How It Works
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
            From first contact to final handover — we make the entire process
            smooth and stress-free.
          </p>
        </div>

        {/* Steps */}
        <div
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6"
          data-ocid="process.list"
        >
          {processSteps.map((step, i) => (
            <div
              key={step.id}
              className="animate-on-scroll relative flex flex-col items-center text-center"
              style={{ animationDelay: STAGGER_DELAYS[i] ?? "0s" }}
              data-ocid={`process.item.${i + 1}`}
            >
              {/* Desktop connecting line (right side) */}
              {i < processSteps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px"
                  style={{
                    background:
                      "linear-gradient(to right, #E53935 0%, #E0E0E0 100%)",
                  }}
                >
                  {/* Arrow head */}
                  <div
                    className="absolute right-0 top-[-4px] w-2 h-2 rotate-45"
                    style={{
                      borderTop: "1.5px solid #E0E0E0",
                      borderRight: "1.5px solid #E0E0E0",
                    }}
                  />
                </div>
              )}

              {/* Step number circle */}
              <div className="relative z-10 mb-4">
                <div
                  className="w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-elevated transition-smooth hover:-translate-y-1"
                  style={{ backgroundColor: "#C62828" }}
                >
                  <span className="font-display font-bold text-xl leading-none text-white">
                    {step.step}
                  </span>
                </div>
              </div>

              {/* Icon */}
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{
                  backgroundColor: "rgba(229,57,53,0.10)",
                  color: "#E53935",
                }}
              >
                {STEP_ICONS[i]}
              </div>

              <h3
                className="font-display font-bold text-base mb-2"
                style={{ color: "#1A1A1A" }}
              >
                {step.title}
              </h3>
              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: "#555555" }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 animate-on-scroll">
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md font-body font-bold text-sm text-white transition-smooth hover:opacity-90 active:scale-95 hover:-translate-y-0.5 hover:shadow-red-glow"
            style={{ backgroundColor: "#C62828" }}
            data-ocid="process.start_button"
          >
            Start Your Property Journey
          </button>
        </div>
      </div>
    </section>
  );
}
