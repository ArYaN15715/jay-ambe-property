import { Badge } from "@/components/ui/badge";
import { properties } from "@/data";
import type { Property, PropertyCategory, PropertyStatus } from "@/types";
import { ArrowRight, BedDouble, MapPin, Maximize2 } from "lucide-react";
import { useState } from "react";
import { PropertyDetailModal } from "./PropertyDetailModal";

type TabFilter = "All" | "Buy" | "Rent" | "Commercial" | "Investment";

const TAB_FILTERS: Array<{ label: TabFilter }> = [
  { label: "All" },
  { label: "Buy" },
  { label: "Rent" },
  { label: "Commercial" },
  { label: "Investment" },
];

const BADGE_COLORS: Record<string, string> = {
  "Hot Deal": "#E53935",
  Premium: "#C9A14A",
  "High ROI": "#2E7D32",
  Luxury: "#7B1FA2",
  New: "#0277BD",
};

function tabToFilter(tab: TabFilter): {
  category?: PropertyCategory;
  status?: PropertyStatus;
} {
  if (tab === "All") return {};
  if (tab === "Buy") return { status: "For Sale" };
  if (tab === "Rent") return { status: "For Rent" };
  if (tab === "Commercial") return { category: "Commercial" };
  if (tab === "Investment") return { category: "Investment" };
  return {};
}

export function PropertiesSection() {
  const [activeTab, setActiveTab] = useState<TabFilter>("All");
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );

  const filter = tabToFilter(activeTab);
  const filtered = properties.filter((p) => {
    if (filter.status && p.status !== filter.status) return false;
    if (filter.category && p.category !== filter.category) return false;
    return true;
  });

  return (
    <>
      <section
        id="properties"
        className="py-16 sm:py-20 bg-background"
        data-ocid="properties.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <span
              className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-3"
              style={{ color: "#E53935" }}
            >
              Hand-Picked Listings
            </span>
            <h2
              className="font-display font-bold text-3xl sm:text-4xl mb-3"
              style={{ color: "#1A1A1A" }}
            >
              Featured Properties
            </h2>
            <div className="flex justify-center mb-4">
              <div
                className="w-12 h-1 rounded-full"
                style={{ backgroundColor: "#E53935" }}
              />
            </div>
            <p
              className="font-body text-base max-w-xl mx-auto"
              style={{ color: "#555555" }}
            >
              Verified properties in prime Gandhinagar and GIFT City locations.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2 justify-center mb-8"
            data-ocid="properties.filters"
          >
            {TAB_FILTERS.map((f) => (
              <button
                key={f.label}
                type="button"
                onClick={() => setActiveTab(f.label)}
                className="px-5 py-2 rounded-full text-sm font-body font-semibold transition-all duration-200"
                style={
                  activeTab === f.label
                    ? { backgroundColor: "#C62828", color: "#fff" }
                    : { backgroundColor: "#F5F5F5", color: "#555555" }
                }
                onMouseEnter={(e) => {
                  if (activeTab !== f.label) {
                    (
                      e.currentTarget as HTMLButtonElement
                    ).style.backgroundColor = "#E0E0E0";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== f.label) {
                    (
                      e.currentTarget as HTMLButtonElement
                    ).style.backgroundColor = "#F5F5F5";
                  }
                }}
                data-ocid={`properties.filter_tab_${f.label.toLowerCase()}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-ocid="properties.list"
          >
            {filtered.map((property, i) => (
              <PropertyCard
                key={property.id}
                property={property}
                index={i + 1}
                onViewDetails={setSelectedProperty}
              />
            ))}
          </div>

          {/* View All CTA */}
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 px-8 py-3 rounded-md font-body font-semibold text-sm border-2 transition-all duration-200 hover:text-white active:scale-95"
              style={{ borderColor: "#C62828", color: "#C62828" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "#C62828";
                (e.currentTarget as HTMLButtonElement).style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "#C62828";
              }}
              data-ocid="properties.view_all_button"
            >
              View All Properties
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </>
  );
}

interface PropertyCardProps {
  property: Property;
  index: number;
  onViewDetails: (p: Property) => void;
}

function PropertyCard({ property, index, onViewDetails }: PropertyCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="bg-white rounded-xl overflow-hidden cursor-pointer group"
      style={{
        borderLeft: "3px solid #E53935",
        boxShadow: hovered
          ? "0 16px 40px rgba(229,57,53,0.14), 0 4px 12px rgba(0,0,0,0.1)"
          : "0 2px 12px rgba(0,0,0,0.08)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "box-shadow 0.25s ease, transform 0.25s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-ocid={`properties.item.${index}`}
    >
      {/* Image */}
      <div
        className="relative h-48 overflow-hidden"
        style={{ backgroundColor: "#F5F5F5" }}
      >
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
          style={{
            transform: hovered ? "scale(1.07)" : "scale(1)",
            transition: "transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94)",
          }}
          loading="lazy"
        />

        {/* Dark overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.62) 0%, transparent 55%)",
          }}
        />

        {/* Hover overlay with View Details */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backgroundColor: "rgba(26,26,26,0.58)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.25s ease",
          }}
        >
          <button
            type="button"
            onClick={() => onViewDetails(property)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-body font-bold text-white transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{ backgroundColor: "#E53935" }}
            data-ocid={`properties.view_details_button.${index}`}
          >
            View Details
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Status pill */}
        <span
          className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-body font-bold text-white"
          style={{
            backgroundColor:
              property.status === "For Sale" ? "#E53935" : "#2E7D32",
          }}
        >
          {property.status}
        </span>

        {/* Hot badge */}
        {property.badge && (
          <span
            className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-body font-bold text-white"
            style={{ backgroundColor: BADGE_COLORS[property.badge] ?? "#555" }}
          >
            {property.badge}
          </span>
        )}

        {/* Price at bottom of image */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-2.5">
          <span className="font-display font-bold text-lg text-white drop-shadow-sm">
            {property.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3
            className="font-display font-semibold text-sm leading-tight min-w-0 truncate"
            style={{ color: "#1A1A1A" }}
          >
            {property.title}
          </h3>
          <Badge
            variant="outline"
            className="text-[10px] whitespace-nowrap shrink-0 border-border"
          >
            {property.category}
          </Badge>
        </div>

        <div className="flex items-center gap-1 mb-2.5">
          <MapPin size={11} style={{ color: "#E53935" }} />
          <span
            className="text-xs font-body truncate"
            style={{ color: "#555555" }}
          >
            {property.location}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-1 text-xs font-body"
            style={{ color: "#555555" }}
          >
            <Maximize2 size={11} />
            {property.sqft}
          </div>
          {property.beds && (
            <div
              className="flex items-center gap-1 text-xs font-body"
              style={{ color: "#555555" }}
            >
              <BedDouble size={11} />
              {property.beds} BHK
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
