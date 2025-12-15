import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MapPin, Phone, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useState("Delhi NCR");
  const pathname = useLocation().pathname;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/hospitals", label: "Hospitals" },
    { href: "/doctors", label: "Doctors" },
    { href: "/specialties", label: "Specialties" },
    { href: "/emergency", label: "Emergency", highlight: true },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary">
            <span className="text-lg font-bold text-primary-foreground">M+</span>
          </div>
          <span className="text-xl font-bold text-foreground">MediBook</span>
        </Link>

        {/* Location Selector - Desktop */}
        <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary cursor-pointer hover:bg-secondary/80 transition-colors">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">{location}</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                pathname === link.href
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                link.highlight && "text-destructive hover:text-destructive"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="tel:1800-123-4567"
            className="hidden md:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span>1800-123-4567</span>
          </a>
          
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <User className="h-4 w-4" />
            Login
          </Button>
          
          <Button size="sm" className="hidden sm:flex">
            Book Appointment
          </Button>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden border-t border-border bg-card animate-fade-in">
          <div className="container py-4 space-y-3">
            {/* Location - Mobile */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{location}</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground ml-auto" />
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  pathname === link.href
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  link.highlight && "text-destructive"
                )}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex gap-3 pt-3 border-t border-border">
              <Button variant="outline" size="sm" className="flex-1">
                <User className="h-4 w-4" />
                Login
              </Button>
              <Button size="sm" className="flex-1">
                Book Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
