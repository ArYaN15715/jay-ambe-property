import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const WHATSAPP_NUMBER = "919876543210";
const CALL_NUMBER = "+91 98765 43210";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-16 sm:py-20"
      style={{ backgroundColor: "#F5F5F5" }}
      data-ocid="contact.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-on-scroll">
          <span
            className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#E53935" }}
          >
            Get In Touch
          </span>
          <h2
            className="font-display font-bold text-3xl sm:text-4xl mb-4"
            style={{ color: "#1A1A1A" }}
          >
            Contact Us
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
            Ready to find your perfect property? Our advisors are available 6
            days a week.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6 animate-on-scroll">
            <div className="bg-card rounded-xl p-6 shadow-card">
              <h3
                className="font-display font-bold text-lg mb-5"
                style={{ color: "#1A1A1A" }}
              >
                Jay Ambe Property Solution
              </h3>
              <div className="space-y-4">
                <a
                  href={`tel:${CALL_NUMBER.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 group transition-smooth"
                  data-ocid="contact.phone_link"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-smooth group-hover:scale-110"
                    style={{ backgroundColor: "rgba(229,57,53,0.08)" }}
                  >
                    <Phone size={18} style={{ color: "#E53935" }} />
                  </div>
                  <div>
                    <div
                      className="font-body font-semibold text-sm"
                      style={{ color: "#1A1A1A" }}
                    >
                      Call Us
                    </div>
                    <div
                      className="font-body text-sm group-hover:underline"
                      style={{ color: "#555555" }}
                    >
                      {CALL_NUMBER}
                    </div>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20need%20help%20with%20a%20property%20in%20Gandhinagar.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group transition-smooth"
                  data-ocid="contact.whatsapp_link"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-smooth group-hover:scale-110"
                    style={{ backgroundColor: "rgba(37,211,102,0.1)" }}
                  >
                    <MessageCircle size={18} style={{ color: "#25D366" }} />
                  </div>
                  <div>
                    <div
                      className="font-body font-semibold text-sm"
                      style={{ color: "#1A1A1A" }}
                    >
                      WhatsApp
                    </div>
                    <div
                      className="font-body text-sm group-hover:underline"
                      style={{ color: "#555555" }}
                    >
                      Chat with us instantly
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(229,57,53,0.08)" }}
                  >
                    <Mail size={18} style={{ color: "#E53935" }} />
                  </div>
                  <div>
                    <div
                      className="font-body font-semibold text-sm"
                      style={{ color: "#1A1A1A" }}
                    >
                      Email
                    </div>
                    <div
                      className="font-body text-sm"
                      style={{ color: "#555555" }}
                    >
                      info@jayambeproperty.com
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: "rgba(229,57,53,0.08)" }}
                  >
                    <MapPin size={18} style={{ color: "#E53935" }} />
                  </div>
                  <div>
                    <div
                      className="font-body font-semibold text-sm"
                      style={{ color: "#1A1A1A" }}
                    >
                      Office
                    </div>
                    <div
                      className="font-body text-sm leading-relaxed"
                      style={{ color: "#555555" }}
                    >
                      Near PDPU Campus, Gandhinagar — 382007
                      <br />
                      Gujarat, India
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(229,57,53,0.08)" }}
                  >
                    <Clock size={18} style={{ color: "#E53935" }} />
                  </div>
                  <div>
                    <div
                      className="font-body font-semibold text-sm"
                      style={{ color: "#1A1A1A" }}
                    >
                      Hours
                    </div>
                    <div
                      className="font-body text-sm"
                      style={{ color: "#555555" }}
                    >
                      Mon–Sat: 9:00 AM – 7:00 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map embed */}
            <div className="bg-card rounded-xl overflow-hidden shadow-card">
              <iframe
                title="Jay Ambe Property Solution — Gandhinagar Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.2263890748857!2d72.6397!3d23.1518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2bf3c98c5e1d%3A0xb7dad7e4c4f0a1c1!2sPDPU%2C%20Gandhinagar%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Inquiry Form */}
          <div
            className="bg-card rounded-xl p-6 shadow-card animate-on-scroll"
            style={{ animationDelay: "0.15s" }}
          >
            <h3
              className="font-display font-bold text-lg mb-5"
              style={{ color: "#1A1A1A" }}
            >
              Send Inquiry
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20have%20an%20inquiry%20about%20a%20property.`;
                window.open(wa, "_blank");
              }}
              className="space-y-4"
              data-ocid="contact.form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-body font-semibold mb-1.5"
                    style={{ color: "#1A1A1A" }}
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-3 py-2.5 rounded-md border text-sm font-body bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-[#E53935] transition-smooth"
                    style={{ borderColor: "#E0E0E0" }}
                    data-ocid="contact.name_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-body font-semibold mb-1.5"
                    style={{ color: "#1A1A1A" }}
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2.5 rounded-md border text-sm font-body bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-[#E53935] transition-smooth"
                    style={{ borderColor: "#E0E0E0" }}
                    data-ocid="contact.phone_input"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-interest"
                  className="block text-xs font-body font-semibold mb-1.5"
                  style={{ color: "#1A1A1A" }}
                >
                  I'm Interested In
                </label>
                <select
                  id="contact-interest"
                  className="w-full px-3 py-2.5 rounded-md border text-sm font-body bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-[#E53935] transition-smooth"
                  style={{ borderColor: "#E0E0E0" }}
                  data-ocid="contact.interest_select"
                >
                  <option>Buying a Property</option>
                  <option>Renting a Property</option>
                  <option>Commercial Space</option>
                  <option>Investment Consulting</option>
                  <option>GIFT City Investment</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-body font-semibold mb-1.5"
                  style={{ color: "#1A1A1A" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  placeholder="Tell us your requirements, budget, or preferred location..."
                  className="w-full px-3 py-2.5 rounded-md border text-sm font-body bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-[#E53935] transition-smooth resize-none"
                  style={{ borderColor: "#E0E0E0" }}
                  data-ocid="contact.message_textarea"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-md font-body font-bold text-sm text-white transition-smooth hover:opacity-90 active:scale-95 hover:-translate-y-0.5 hover:shadow-red-glow"
                style={{ backgroundColor: "#C62828" }}
                data-ocid="contact.submit_button"
              >
                Send Inquiry via WhatsApp
              </button>

              <p
                className="text-center font-body text-xs"
                style={{ color: "#555555" }}
              >
                We typically respond within 30 minutes during business hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
