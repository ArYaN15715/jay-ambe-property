import type { ProcessStep, Property, Service, Testimonial } from "@/types";

const DEFAULT_CONTACT = {
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
};

export const properties: Property[] = [
  {
    id: 1,
    title: "GIFT City Office Space",
    price: "₹85 Lakh",
    location: "GIFT City, Gandhinagar",
    area: "GIFT City",
    category: "Commercial",
    status: "For Sale",
    sqft: "1,200 sq ft",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    badge: "Hot Deal",
    floor: "8th Floor",
    facing: "North-East",
    possession: "Ready to Move",
    description:
      "A premium commercial office space inside the iconic GIFT City SEZ — India's first operational smart city and IFSC. Ideal for fintech firms, financial services, and global enterprises seeking a world-class business address. Offers unmatched connectivity and zero stamp duty benefits.",
    amenities: [
      "Parking",
      "24/7 Security",
      "Power Backup",
      "Lift",
      "CCTV",
      "High-Speed Internet",
      "Fire Safety",
    ],
    contact: DEFAULT_CONTACT,
  },
  {
    id: 2,
    title: "Residential Plot",
    price: "₹45 Lakh",
    location: "Sector 9, Gandhinagar",
    area: "Sector 9",
    category: "Residential",
    status: "For Sale",
    sqft: "2,400 sq ft",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    floor: "Ground Floor",
    facing: "East",
    possession: "Immediate",
    description:
      "A well-located residential plot in the peaceful Sector 9 of Gandhinagar, ideal for building your dream home. The sector enjoys excellent infrastructure, green cover, and proximity to top schools and hospitals. Clear title, GDUDA approved, ready for construction.",
    amenities: [
      "Corner Plot",
      "Wide Road Access",
      "Electricity Connection",
      "Water Connection",
      "Drainage",
    ],
    contact: DEFAULT_CONTACT,
  },
  {
    id: 3,
    title: "Commercial Shop",
    price: "₹32 Lakh",
    location: "Infocity Road, Gandhinagar",
    area: "Infocity Road",
    category: "Commercial",
    status: "For Rent",
    sqft: "650 sq ft",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    floor: "Ground Floor",
    facing: "West",
    possession: "Immediate",
    description:
      "High-footfall commercial shop on Infocity Road — one of Gandhinagar's busiest arterial roads connecting IT hubs and GIFT City. Perfect for retail, F&B outlet, pharmacy, or service business. Prime frontage with large glass facade and attached storage area.",
    amenities: [
      "Frontage Signage",
      "CCTV",
      "Parking Lot",
      "Power Backup",
      "Water Supply",
    ],
    contact: DEFAULT_CONTACT,
  },
  {
    id: 4,
    title: "Luxury Apartment",
    price: "₹1.2 Crore",
    location: "GIFT City, Gandhinagar",
    area: "GIFT City",
    category: "Residential",
    status: "For Sale",
    beds: 3,
    sqft: "1,850 sq ft",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    badge: "Premium",
    floor: "12th Floor",
    facing: "North",
    possession: "Dec 2025",
    description:
      "A meticulously designed 3 BHK luxury apartment inside GIFT City's residential precinct offering spectacular skyline views. Features Italian marble flooring, modular kitchen, and smart home automation. An exceptional lifestyle investment with strong rental demand from GIFT City professionals.",
    amenities: [
      "Club House",
      "Swimming Pool",
      "Gym",
      "Parking",
      "24/7 Security",
      "Power Backup",
      "Children's Play Area",
      "Lift",
    ],
    contact: DEFAULT_CONTACT,
  },
  {
    id: 5,
    title: "Investment Plot",
    price: "₹60 Lakh",
    location: "Near PDPU, Gandhinagar",
    area: "Near PDPU",
    category: "Investment",
    status: "For Sale",
    sqft: "3,000 sq ft",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    badge: "High ROI",
    floor: "Ground + 1",
    facing: "South-East",
    possession: "Immediate",
    description:
      "A prime investment-grade land parcel adjacent to PDPU campus — one of Gujarat's fastest-appreciating micro-markets. Surrounded by student housing demand and upcoming commercial projects. Ideal for build-to-rent residential units, PG accommodations, or mixed-use development with projected 3-year ROI of 35–45%.",
    amenities: [
      "Ring Road Access",
      "Electricity & Water",
      "Clear Title",
      "GDUDA Approved",
      "Near University",
    ],
    contact: DEFAULT_CONTACT,
  },
  {
    id: 6,
    title: "Business Office",
    price: "₹28 Lakh",
    location: "Sector 16, Gandhinagar",
    area: "Sector 16",
    category: "Commercial",
    status: "For Rent",
    sqft: "900 sq ft",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    floor: "3rd Floor",
    facing: "East",
    possession: "Immediate",
    description:
      "A fully furnished, move-in ready office in the established commercial hub of Sector 16 Gandhinagar. Suitable for startups, consulting firms, and branch offices. Features open plan layout, dedicated meeting room, and branded reception area. 5 minutes from Gandhinagar Bus Stand and metro corridor.",
    amenities: [
      "Furnished",
      "AC",
      "Internet Ready",
      "Parking",
      "CCTV",
      "Power Backup",
      "Reception Area",
    ],
    contact: DEFAULT_CONTACT,
  },
  {
    id: 7,
    title: "Premium Villa",
    price: "₹2.5 Crore",
    location: "Kudasan, Gandhinagar",
    area: "Kudasan",
    category: "Residential",
    status: "For Sale",
    beds: 4,
    sqft: "4,200 sq ft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    badge: "Luxury",
    floor: "Ground + 2",
    facing: "East",
    possession: "Ready to Move",
    description:
      "A stunning 4 BHK bungalow in the coveted Kudasan neighbourhood, Gandhinagar's premium residential enclave. Designed by an award-winning architect, featuring a private garden, rooftop terrace, and premium imported fittings throughout. Minutes from Infocity, GIFT City, and top international schools.",
    amenities: [
      "Private Garden",
      "Rooftop Terrace",
      "Home Theatre",
      "Modular Kitchen",
      "Smart Home",
      "3-Car Parking",
      "CCTV",
      "Solar Power",
    ],
    contact: DEFAULT_CONTACT,
  },
  {
    id: 8,
    title: "GIFT City Tower Unit",
    price: "₹95 Lakh",
    location: "GIFT City, Gandhinagar",
    area: "GIFT City",
    category: "Commercial",
    status: "For Sale",
    sqft: "1,450 sq ft",
    image:
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80",
    badge: "New",
    floor: "15th Floor",
    facing: "North-East",
    possession: "Mar 2026",
    description:
      "A newly launched Grade-A commercial unit in GIFT City's landmark tower — offering panoramic views over the Sabarmati waterfront and the city skyline. Positioned in India's premier IFSC zone with SEZ tax benefits, state-of-the-art infrastructure, and direct access to India's first international bullion exchange.",
    amenities: [
      "IFSC Zone",
      "SEZ Benefits",
      "High-Speed Elevator",
      "Parking",
      "24/7 Security",
      "Data Centre Grade Power",
      "Concierge",
      "CCTV",
    ],
    contact: DEFAULT_CONTACT,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    text: "Nice staff, good service. Found my dream home in Gandhinagar within a month. The team was very professional and understood exactly what I was looking for.",
    author: "Rajesh Patel",
    role: "Homebuyer, Gandhinagar",
    rating: 5,
  },
  {
    id: 2,
    text: "Best location for my business. Jay Ambe team understood my needs perfectly and helped me find the ideal commercial space in no time.",
    author: "Amit Shah",
    role: "Business Owner, GIFT City",
    rating: 5,
  },
  {
    id: 3,
    text: "Very professional team. Helped me invest in GIFT City at the right time. My investment has already appreciated significantly in just one year.",
    author: "Priya Mehta",
    role: "Property Investor",
    rating: 5,
  },
  {
    id: 4,
    text: "Excellent service! Got the best deal on a commercial property. The team handled all the paperwork and made the entire process stress-free.",
    author: "Suresh Kumar",
    role: "Commercial Tenant, Sector 16",
    rating: 4,
  },
];

export const services: Service[] = [
  {
    id: 1,
    title: "Property Buying",
    icon: "Home",
    description:
      "Find your perfect property at the best price with expert guidance from our experienced advisors.",
  },
  {
    id: 2,
    title: "Commercial Spaces",
    icon: "Building2",
    description:
      "Premium office and retail locations for your business, in prime Gandhinagar and GIFT City areas.",
  },
  {
    id: 3,
    title: "Investment Consulting",
    icon: "TrendingUp",
    description:
      "Maximize ROI with expert GIFT City investment guidance and market insights from our specialists.",
  },
  {
    id: 4,
    title: "Property Leasing",
    icon: "Key",
    description:
      "Hassle-free leasing for residential and commercial properties with full legal support.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    step: 1,
    title: "Share Requirement",
    description:
      "Tell us what you're looking for — property type, budget, location preference, and timeline.",
  },
  {
    id: 2,
    step: 2,
    title: "Get Curated Options",
    description:
      "We shortlist the best matching properties from our verified network and present them to you.",
  },
  {
    id: 3,
    step: 3,
    title: "Site Visit",
    description:
      "Personally tour shortlisted properties with our expert to evaluate them firsthand.",
  },
  {
    id: 4,
    step: 4,
    title: "Close Deal",
    description:
      "We handle all paperwork, negotiations, and legalities through to final closure.",
  },
];
