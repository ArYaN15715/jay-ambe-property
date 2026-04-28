import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";

export function GoogleMapSection() {
  const googleMapsUrl =
    "https://maps.google.com/?q=GIFT+City,Gandhinagar,Gujarat";
  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=GIFT+City,Gandhinagar,Gujarat";
  const whatsappUrl =
    "https://wa.me/919876543210?text=Hello%2C%20I%20am%20interested%20in%20your%20properties.";

  return (
    <section
      id="location"
      className="animate-on-scroll py-16 md:py-24 bg-white"
      aria-label="Our Location"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-[#E53935] text-sm font-semibold tracking-widest uppercase mb-3">
            FIND US
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
            Visit Our Office
          </h2>
          <div className="w-16 h-1 bg-[#E53935] mx-auto mb-5 rounded-full" />
          <p className="text-[#555555] text-lg max-w-xl mx-auto">
            Conveniently located near GIFT City and PDPU — come meet us in
            person or reach out to plan your next property investment.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Left — Map (60%) */}
          <div className="lg:col-span-3">
            {/* Decorative accent behind map */}
            <div className="relative">
              <div
                className="absolute -top-3 -left-3 w-24 h-24 rounded-xl opacity-10 pointer-events-none"
                style={{ background: "#E53935" }}
              />
              <div
                className="absolute -bottom-3 -right-3 w-16 h-16 rounded-full opacity-10 pointer-events-none"
                style={{ background: "#C62828" }}
              />

              {/* Map iframe container */}
              <div className="relative rounded-xl border-2 border-[#E53935] shadow-lg overflow-hidden">
                <iframe
                  title="JAY AMBE PROPERTY SOLUTION Location — Gandhinagar GIFT City"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=72.5800%2C23.1800%2C72.6800%2C23.2400&layer=mapnik&marker=23.2156%2C72.6369"
                  width="100%"
                  className="block w-full h-[280px] md:h-[400px]"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* View on Google Maps link */}
            <div className="mt-3 flex justify-end">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#E53935] hover:text-[#C62828] font-medium transition-colors duration-200"
                data-ocid="map.view_on_google_maps_link"
              >
                <ExternalLink size={14} />
                View on Google Maps
              </a>
            </div>
          </div>

          {/* Right — Office Info (40%) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Office Name */}
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1A1A1A] leading-tight">
                JAY AMBE PROPERTY SOLUTION
              </h3>
              <p className="text-[#E53935] font-semibold mt-1">
                Your Trusted Partner in Gandhinagar
              </p>
            </div>

            {/* Contact Details */}
            <div className="flex flex-col gap-4">
              {/* Address */}
              <div className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0 w-9 h-9 rounded-full bg-[#FFF0F0] flex items-center justify-center">
                  <MapPin size={18} className="text-[#E53935]" />
                </span>
                <div>
                  <p className="font-semibold text-[#1A1A1A] text-sm">
                    Address
                  </p>
                  <p className="text-[#555555] text-sm leading-relaxed mt-0.5">
                    Near PDPU Gate, Raysan,
                    <br />
                    Gandhinagar – 382007,
                    <br />
                    Gujarat, India
                  </p>
                  <p className="text-[#E53935] text-xs font-medium mt-1">
                    ★ Near GIFT City & PDPU
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#FFF0F0] flex items-center justify-center">
                  <Phone size={18} className="text-[#E53935]" />
                </span>
                <div>
                  <p className="font-semibold text-[#1A1A1A] text-sm">Phone</p>
                  <a
                    href="tel:+919876543210"
                    className="text-[#555555] text-sm hover:text-[#E53935] transition-colors"
                    data-ocid="map.phone_link"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#F0FFF4] flex items-center justify-center">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-[#25D366]"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-[#1A1A1A] text-sm">
                    WhatsApp
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#555555] text-sm hover:text-[#25D366] transition-colors"
                    data-ocid="map.whatsapp_link"
                  >
                    Chat with us now
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#FFF0F0] flex items-center justify-center">
                  <Mail size={18} className="text-[#E53935]" />
                </span>
                <div>
                  <p className="font-semibold text-[#1A1A1A] text-sm">Email</p>
                  <a
                    href="mailto:info@jayambeproperties.com"
                    className="text-[#555555] text-sm hover:text-[#E53935] transition-colors"
                    data-ocid="map.email_link"
                  >
                    info@jayambeproperties.com
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#FFF0F0] flex items-center justify-center">
                  <Clock size={18} className="text-[#E53935]" />
                </span>
                <div>
                  <p className="font-semibold text-[#1A1A1A] text-sm">
                    Working Hours
                  </p>
                  <p className="text-[#555555] text-sm">
                    Mon – Sat: 9:00 AM – 7:00 PM
                  </p>
                  <p className="text-[#555555] text-xs mt-0.5">
                    Sunday: By appointment
                  </p>
                </div>
              </div>
            </div>

            {/* Get Directions CTA */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[#C62828] hover:bg-[#E53935] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors duration-200 shadow-md w-full sm:w-auto"
              data-ocid="map.get_directions_button"
            >
              <MapPin size={16} />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
