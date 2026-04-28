import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Properties", href: "#properties" },
  { label: "Investment", href: "#investment" },
  { label: "Contact", href: "#contact" },
];

const WHATSAPP_NUMBER = "919876543210";
const CALL_NUMBER = "+919876543210";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-card transition-smooth ${
        scrolled
          ? "border-b border-border shadow-smooth"
          : "border-b border-transparent"
      }`}
      data-ocid="header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex flex-col leading-none group"
            data-ocid="header.logo_link"
          >
            <span
              className="text-lg sm:text-xl font-display font-bold tracking-tight transition-smooth group-hover:opacity-80"
              style={{ color: "#1A1A1A" }}
            >
              JAY AMBE
            </span>
            <span
              className="text-[10px] sm:text-xs font-body font-semibold tracking-widest uppercase"
              style={{ color: "#E53935" }}
            >
              Property Solution
            </span>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden sm:flex items-center gap-1"
            data-ocid="header.nav"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="hover-red-underline px-3 py-2 text-sm font-body font-medium transition-smooth"
                style={{ color: "#1A1A1A" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#E53935";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#1A1A1A";
                }}
                data-ocid={`header.nav_${link.label.toLowerCase()}_link`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${CALL_NUMBER}`}
              className="ml-3 px-4 py-2 rounded-md text-sm font-body font-semibold text-white transition-smooth hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "#C62828" }}
              data-ocid="header.call_button"
            >
              Call Now
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="sm:hidden p-2 rounded-md text-foreground transition-smooth hover:bg-muted"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-ocid="header.hamburger_button"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-card border-t border-border`}
        data-ocid="header.mobile_menu"
      >
        <nav className="px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="px-3 py-3 text-sm font-body font-medium rounded-md transition-smooth border-b border-border last:border-none"
              style={{ color: "#1A1A1A" }}
              data-ocid={`header.mobile_nav_${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${CALL_NUMBER}`}
            className="mt-2 px-4 py-3 rounded-md text-sm font-body font-semibold text-white text-center transition-smooth"
            style={{ backgroundColor: "#C62828" }}
            data-ocid="header.mobile_call_button"
          >
            Call Now
          </a>
        </nav>
      </div>
    </header>
  );
}

function FloatingCTAs() {
  return (
    <div
      className="fixed bottom-6 right-4 z-50 flex flex-col gap-3"
      data-ocid="floating_ctas"
    >
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20am%20interested%20in%20a%20property%20in%20Gandhinagar.`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center rounded-full shadow-elevated text-white animate-pulse-soft transition-smooth hover:scale-110 active:scale-95"
        style={{ backgroundColor: "#25D366", width: "52px", height: "52px" }}
        aria-label="Chat on WhatsApp"
        data-ocid="floating_ctas.whatsapp_button"
      >
        <MessageCircle size={24} />
      </a>

      {/* Call */}
      <div className="relative">
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-30"
          style={{ backgroundColor: "#C62828" }}
        />
        <a
          href={`tel:${CALL_NUMBER}`}
          className="relative flex items-center justify-center rounded-full shadow-elevated text-white transition-smooth hover:scale-110 active:scale-95"
          style={{ backgroundColor: "#C62828", width: "52px", height: "52px" }}
          aria-label="Call us"
          data-ocid="floating_ctas.call_button"
        >
          <Phone size={22} />
        </a>
      </div>
    </div>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 sm:pt-18">{children}</main>
      <FloatingCTAs />
    </div>
  );
}
