import type { Property } from "@/types";
import {
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Compass,
  MapPin,
  Maximize2,
  Phone,
  X,
} from "lucide-react";
import { useEffect } from "react";

interface PropertyDetailModalProps {
  property: Property;
  onClose: () => void;
}

const BADGE_COLORS: Record<string, string> = {
  "Hot Deal": "#E53935",
  Premium: "#C9A14A",
  "High ROI": "#2E7D32",
  Luxury: "#7B1FA2",
  New: "#0277BD",
};

export function PropertyDetailModal({
  property,
  onClose,
}: PropertyDetailModalProps) {
  // Lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // ESC key closes modal
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in ${property.title}`,
  );
  const whatsappUrl = `https://wa.me/${property.contact?.whatsapp ?? "919876543210"}?text=${whatsappMsg}`;
  const callUrl = `tel:${property.contact?.phone ?? "+91 98765 43210"}`;

  return (
    <dialog
      open
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 m-0 w-full h-full max-w-none max-h-none bg-transparent"
      style={{
        backgroundColor: "rgba(0,0,0,0.72)",
        backdropFilter: "blur(4px)",
      }}
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      aria-label={`Property detail: ${property.title}`}
      data-ocid="property_modal.dialog"
    >
      {/* Modal Panel */}
      <div
        className="relative bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        style={{
          animation: "modalIn 0.22s cubic-bezier(0.34,1.56,0.64,1) both",
        }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        role="document"
        data-ocid="property_modal.panel"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/90 hover:bg-red-50 transition-colors duration-200 shadow-md"
          style={{ color: "#1A1A1A" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#E53935";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#1A1A1A";
          }}
          aria-label="Close modal"
          data-ocid="property_modal.close_button"
        >
          <X size={18} />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 sm:h-80 rounded-t-2xl overflow-hidden bg-gray-200">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          {/* Image gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 55%)",
            }}
          />
          {/* Price on image */}
          <div className="absolute bottom-4 left-5">
            <span className="font-display font-bold text-2xl sm:text-3xl text-white drop-shadow-lg">
              {property.price}
            </span>
          </div>
          {/* Status pill */}
          <span
            className="absolute bottom-4 right-5 px-3 py-1 rounded-full text-xs font-body font-bold text-white"
            style={{
              backgroundColor:
                property.status === "For Sale" ? "#E53935" : "#2E7D32",
            }}
          >
            {property.status}
          </span>
          {/* Special badge */}
          {property.badge && (
            <span
              className="absolute top-4 left-5 px-3 py-1 rounded-full text-xs font-body font-bold text-white"
              style={{
                backgroundColor: BADGE_COLORS[property.badge] ?? "#555",
              }}
            >
              {property.badge}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7">
          {/* Title + Category */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <h2
              className="font-display font-bold text-xl sm:text-2xl leading-tight"
              style={{ color: "#1A1A1A" }}
            >
              {property.title}
            </h2>
            <span
              className="shrink-0 px-3 py-1 rounded-full text-xs font-body font-semibold border"
              style={{ borderColor: "#E0E0E0", color: "#555555" }}
            >
              {property.category}
            </span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 mb-4">
            <MapPin size={14} style={{ color: "#E53935" }} />
            <span className="text-sm font-body" style={{ color: "#555555" }}>
              {property.location}
            </span>
          </div>

          {/* Key stats chips */}
          <div className="flex flex-wrap gap-2 mb-5">
            <Chip icon={<Maximize2 size={13} />} label={property.sqft} />
            {property.beds && (
              <Chip
                icon={<BedDouble size={13} />}
                label={`${property.beds} BHK`}
              />
            )}
            {property.floor && (
              <Chip icon={<Building2 size={13} />} label={property.floor} />
            )}
            {property.facing && (
              <Chip
                icon={<Compass size={13} />}
                label={`${property.facing} Facing`}
              />
            )}
          </div>

          {/* About */}
          {property.description && (
            <section className="mb-5">
              <SectionHeading>About This Property</SectionHeading>
              <p
                className="text-sm font-body leading-relaxed"
                style={{ color: "#555555" }}
              >
                {property.description}
              </p>
            </section>
          )}

          {/* Property Details grid */}
          <section className="mb-5">
            <SectionHeading>Property Details</SectionHeading>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <DetailItem label="Category" value={property.category} />
              <DetailItem label="Status" value={property.status} />
              <DetailItem label="Area" value={property.sqft} />
              {property.possession && (
                <DetailItem label="Possession" value={property.possession} />
              )}
              {property.facing && (
                <DetailItem label="Facing" value={property.facing} />
              )}
              {property.floor && (
                <DetailItem label="Floor" value={property.floor} />
              )}
            </div>
          </section>

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <section className="mb-6">
              <SectionHeading>Amenities</SectionHeading>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((a) => (
                  <span
                    key={a}
                    className="px-3 py-1 rounded-full text-xs font-body font-medium border"
                    style={{
                      backgroundColor: "#F5F5F5",
                      borderColor: "#E0E0E0",
                      color: "#1A1A1A",
                    }}
                  >
                    {a}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Divider */}
          <div className="border-t mb-6" style={{ borderColor: "#E0E0E0" }} />

          {/* CTA */}
          <div>
            <p
              className="font-body font-semibold text-sm mb-3"
              style={{ color: "#1A1A1A" }}
            >
              Interested? Get in touch
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2.5 py-3 rounded-xl font-body font-bold text-sm text-white transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-95"
                style={{ backgroundColor: "#25D366" }}
                data-ocid="property_modal.whatsapp_button"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
              <a
                href={callUrl}
                className="flex-1 flex items-center justify-center gap-2.5 py-3 rounded-xl font-body font-bold text-sm text-white transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-95"
                style={{ backgroundColor: "#C62828" }}
                data-ocid="property_modal.call_button"
              >
                <Phone size={16} />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.94); }
          to   { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes modalIn { from { opacity: 0; } to { opacity: 1; } }
        }
      `}</style>
    </dialog>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="font-display font-semibold text-sm mb-3 uppercase tracking-wide"
      style={{ color: "#1A1A1A" }}
    >
      {children}
    </h3>
  );
}

function Chip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-body font-medium border"
      style={{
        backgroundColor: "#F5F5F5",
        borderColor: "#E0E0E0",
        color: "#555555",
      }}
    >
      {icon}
      {label}
    </span>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="p-3 rounded-xl border"
      style={{ backgroundColor: "#F5F5F5", borderColor: "#E0E0E0" }}
    >
      <p
        className="text-[10px] font-body uppercase tracking-wider mb-0.5"
        style={{ color: "#555555" }}
      >
        {label}
      </p>
      <p
        className="text-sm font-body font-semibold truncate"
        style={{ color: "#1A1A1A" }}
      >
        {value}
      </p>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
