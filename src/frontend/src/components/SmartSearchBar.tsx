import { Search } from "lucide-react";
import { useState } from "react";

const TABS = ["Buy", "Rent", "Commercial", "Investment"] as const;
type Tab = (typeof TABS)[number];

const LOCATIONS = [
  "All Locations",
  "GIFT City",
  "Sector 9, Gandhinagar",
  "Infocity Road",
  "Near PDPU",
  "Sector 16",
  "Kudasan",
];

const BUDGETS: Record<Tab, string[]> = {
  Buy: [
    "Any Budget",
    "Under ₹30 Lakh",
    "₹30–60 Lakh",
    "₹60L–1 Crore",
    "₹1 Crore+",
  ],
  Rent: ["Any Budget", "Under ₹10K/mo", "₹10–20K/mo", "₹20–40K/mo", "₹40K+/mo"],
  Commercial: [
    "Any Budget",
    "Under ₹50 Lakh",
    "₹50L–1 Crore",
    "₹1–3 Crore",
    "₹3 Crore+",
  ],
  Investment: [
    "Any Budget",
    "Under ₹30 Lakh",
    "₹30–60 Lakh",
    "₹60L–1.5 Crore",
    "₹1.5 Crore+",
  ],
};

const PROPERTY_TYPES: Record<Tab, string[]> = {
  Buy: ["Any Type", "Apartment", "Villa", "Plot", "Independent House"],
  Rent: [
    "Any Type",
    "Apartment",
    "Villa",
    "Independent House",
    "Furnished Flat",
  ],
  Commercial: ["Any Type", "Office Space", "Shop", "Showroom", "Warehouse"],
  Investment: ["Any Type", "Plot", "Land", "Commercial", "Pre-Launch"],
};

export function SmartSearchBar() {
  const [activeTab, setActiveTab] = useState<Tab>("Buy");
  const [location, setLocation] = useState("All Locations");
  const [budget, setBudget] = useState("Any Budget");
  const [propType, setPropType] = useState("Any Type");

  const handleSearch = () => {
    document
      .querySelector("#properties")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="relative z-30 bg-card shadow-elevated"
      data-ocid="search_bar.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tab row */}
        <div
          className="flex overflow-x-auto scrollbar-hide"
          style={{ borderBottom: "1px solid #E0E0E0" }}
          data-ocid="search_bar.tabs"
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setActiveTab(tab);
                setBudget("Any Budget");
                setPropType("Any Type");
              }}
              className="relative px-5 sm:px-7 py-3.5 text-sm font-body font-semibold whitespace-nowrap transition-smooth shrink-0"
              style={{
                color: activeTab === tab ? "#E53935" : "#555555",
                borderBottom:
                  activeTab === tab
                    ? "2.5px solid #E53935"
                    : "2.5px solid transparent",
              }}
              data-ocid={`search_bar.tab_${tab.toLowerCase()}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Inputs row */}
        <div className="py-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
          {/* Location */}
          <div className="flex-1 min-w-0">
            <label
              htmlFor="search-location"
              className="block text-[11px] font-body font-semibold uppercase tracking-wide mb-1.5"
              style={{ color: "#555555" }}
            >
              Location
            </label>
            <select
              id="search-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md border text-sm font-body bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:border-[#E53935] transition-smooth"
              style={{ borderColor: "#E0E0E0" }}
              data-ocid="search_bar.location_select"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div className="flex-1 min-w-0">
            <label
              htmlFor="search-budget"
              className="block text-[11px] font-body font-semibold uppercase tracking-wide mb-1.5"
              style={{ color: "#555555" }}
            >
              Budget
            </label>
            <select
              id="search-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md border text-sm font-body bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:border-[#E53935] transition-smooth"
              style={{ borderColor: "#E0E0E0" }}
              data-ocid="search_bar.budget_select"
            >
              {BUDGETS[activeTab].map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Property Type */}
          <div className="flex-1 min-w-0">
            <label
              htmlFor="search-type"
              className="block text-[11px] font-body font-semibold uppercase tracking-wide mb-1.5"
              style={{ color: "#555555" }}
            >
              Property Type
            </label>
            <select
              id="search-type"
              value={propType}
              onChange={(e) => setPropType(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md border text-sm font-body bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-[#E53935] focus:border-[#E53935] transition-smooth"
              style={{ borderColor: "#E0E0E0" }}
              data-ocid="search_bar.type_select"
            >
              {PROPERTY_TYPES[activeTab].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* Search Button */}
          <div className="sm:pb-0 flex-shrink-0">
            <button
              type="button"
              onClick={handleSearch}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-md font-body font-bold text-sm text-white transition-smooth hover:opacity-90 active:scale-95 hover:-translate-y-0.5 hover:shadow-red-glow"
              style={{ backgroundColor: "#C62828" }}
              data-ocid="search_bar.search_button"
            >
              <Search size={16} />
              Search Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
