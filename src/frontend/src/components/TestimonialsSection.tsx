import { testimonials } from "@/data";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const STARS = [1, 2, 3, 4, 5] as const;

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {STARS.map((s) => (
        <svg
          key={s}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={s <= rating ? "#E53935" : "none"}
          stroke={s <= rating ? "#E53935" : "#ccc"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <title>{`Star ${s}`}</title>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ index }: { index: number }) {
  const t = testimonials[index];
  return (
    <div className="bg-card rounded-xl p-6 shadow-card flex flex-col h-full">
      <Quote
        size={24}
        className="mb-3 opacity-30"
        style={{ color: "#E53935" }}
      />
      <p
        className="font-body text-sm leading-relaxed flex-1 mb-4 italic"
        style={{ color: "#555555" }}
      >
        &ldquo;{t.text}&rdquo;
      </p>
      <StarRow rating={t.rating} />
      <div>
        <div
          className="font-body font-semibold text-sm"
          style={{ color: "#1A1A1A" }}
        >
          {t.author}
        </div>
        <div className="font-body text-xs" style={{ color: "#555555" }}>
          {t.role}
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const count = testimonials.length;

  const prev = () => setCurrent((c) => (c === 0 ? count - 1 : c - 1));
  const next = () => setCurrent((c) => (c === count - 1 ? 0 : c + 1));

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20"
      style={{ backgroundColor: "#F5F5F5" }}
      data-ocid="testimonials.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-on-scroll">
          <span
            className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#E53935" }}
          >
            Client Stories
          </span>
          <h2
            className="font-display font-bold text-3xl sm:text-4xl mb-3"
            style={{ color: "#1A1A1A" }}
          >
            What Our Clients Say
          </h2>
          <div className="flex justify-center mb-4">
            <div
              className="w-12 h-1 rounded-full"
              style={{ backgroundColor: "#E53935" }}
            />
          </div>
        </div>

        {/* Desktop: 4-column grid */}
        <div
          className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-5 animate-on-scroll"
          data-ocid="testimonials.list"
        >
          {testimonials.map((t, i) => (
            <div key={t.id} data-ocid={`testimonials.item.${i + 1}`}>
              <TestimonialCard index={i} />
            </div>
          ))}
        </div>

        {/* Mobile: Carousel with translateX */}
        <div className="sm:hidden" data-ocid="testimonials.carousel">
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex transition-transform duration-400 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={t.id}
                  className="w-full shrink-0"
                  data-ocid={`testimonials.item.${i + 1}`}
                >
                  <TestimonialCard index={i} />
                </div>
              ))}
            </div>
          </div>

          {/* Nav controls */}
          <div className="flex items-center justify-center gap-4 mt-5">
            <button
              type="button"
              onClick={prev}
              className="p-2.5 rounded-full border transition-smooth hover:bg-card active:scale-90"
              style={{ borderColor: "#E0E0E0" }}
              aria-label="Previous testimonial"
              data-ocid="testimonials.carousel_prev"
            >
              <ChevronLeft size={18} style={{ color: "#C62828" }} />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCurrent(i)}
                  className="w-2 h-2 rounded-full transition-smooth"
                  style={{
                    backgroundColor: i === current ? "#E53935" : "#E0E0E0",
                    transform: i === current ? "scale(1.3)" : "scale(1)",
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="p-2.5 rounded-full border transition-smooth hover:bg-card active:scale-90"
              style={{ borderColor: "#E0E0E0" }}
              aria-label="Next testimonial"
              data-ocid="testimonials.carousel_next"
            >
              <ChevronRight size={18} style={{ color: "#C62828" }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
