import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const WHATSAPP_NUMBER = "919876543210";
const CALL_NUMBER = "+91 98765 43210";
const EMAIL = "info@jayambeproperty.com";
const year = new Date().getFullYear();
const hostname = typeof window !== "undefined" ? window.location.hostname : "";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Properties", href: "#properties" },
  { label: "Investment", href: "#investment" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL = [
  { Icon: Facebook, label: "Facebook", href: "#" },
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Linkedin, label: "LinkedIn", href: "#" },
];

export function FooterSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="footer"
      className="py-12 sm:py-16"
      style={{ backgroundColor: "#1A1A1A" }}
      data-ocid="footer.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Column 1: Brand */}
          <div>
            <div className="mb-4">
              <div className="font-display font-bold text-xl text-white tracking-tight">
                JAY AMBE
              </div>
              <div
                className="font-body font-semibold text-xs tracking-widest uppercase"
                style={{ color: "#E53935" }}
              >
                Property Solution
              </div>
            </div>
            <p
              className="font-body text-sm leading-relaxed mb-5"
              style={{ color: "rgba(255,255,255,0.6)" }}
            >
              Gandhinagar's most trusted property advisors. Specialists in GIFT
              City, commercial, and residential investment since 2009.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {SOCIAL.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-smooth hover:scale-110"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                  }}
                  onMouseEnter={(e) => {
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.backgroundColor = "rgba(229,57,53,0.25)";
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#E53935";
                  }}
                  onMouseLeave={(e) => {
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.backgroundColor = "rgba(255,255,255,0.1)";
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "rgba(255,255,255,0.7)";
                  }}
                  data-ocid={`footer.social_${label.toLowerCase()}_link`}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4
              className="font-display font-semibold text-sm uppercase tracking-wider mb-5 pb-2"
              style={{
                color: "#E53935",
                borderBottom: "1px solid rgba(229,57,53,0.2)",
              }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleScroll(link.href)}
                    className="font-body text-sm transition-smooth hover:pl-2"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#FF6B6B";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "rgba(255,255,255,0.6)";
                    }}
                    data-ocid={`footer.nav_${link.label.toLowerCase()}_link`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4
              className="font-display font-semibold text-sm uppercase tracking-wider mb-5 pb-2"
              style={{
                color: "#E53935",
                borderBottom: "1px solid rgba(229,57,53,0.2)",
              }}
            >
              Contact Us
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={15}
                  className="mt-0.5 shrink-0"
                  style={{ color: "#E53935" }}
                />
                <span
                  className="font-body text-sm leading-snug"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  Gandhinagar, Gujarat — Near PDPU &amp; GIFT City
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  size={15}
                  className="shrink-0"
                  style={{ color: "#E53935" }}
                />
                <a
                  href={`tel:${CALL_NUMBER.replace(/\s/g, "")}`}
                  className="font-body text-sm transition-smooth hover:text-white"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                  data-ocid="footer.phone_link"
                >
                  {CALL_NUMBER}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  size={15}
                  className="shrink-0"
                  style={{ color: "#E53935" }}
                />
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-body text-sm transition-smooth hover:text-white"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                  data-ocid="footer.email_link"
                >
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle
                  size={15}
                  className="shrink-0"
                  style={{ color: "#25D366" }}
                />
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm transition-smooth hover:text-white"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                  data-ocid="footer.whatsapp_link"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t mb-6"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="font-body text-xs"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            &copy; {year} Jay Ambe Property Solution. All rights reserved.
          </p>
          <p
            className="font-body text-xs"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
