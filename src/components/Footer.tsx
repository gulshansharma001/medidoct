import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Find Hospitals", href: "/hospitals" },
    { label: "Find Doctors", href: "/doctors" },
    { label: "Specialties", href: "/specialties" },
    { label: "Emergency", href: "/emergency" },
    { label: "Online Consultation", href: "/consultation" },
  ];

  const forPatients = [
    { label: "Book Appointment", href: "/book" },
    { label: "Health Articles", href: "/articles" },
    { label: "Patient Stories", href: "/stories" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact Us", href: "/contact" },
  ];

  const forProviders = [
    { label: "List Your Hospital", href: "/list-hospital" },
    { label: "Doctor Registration", href: "/doctor-register" },
    { label: "Partner with Us", href: "/partner" },
    { label: "Provider Login", href: "/provider-login" },
  ];

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary">
                <span className="text-xl font-bold">M+</span>
              </div>
              <span className="text-2xl font-bold">MediBook</span>
            </Link>
            <p className="text-sm text-primary-foreground/70">
              India's trusted platform for finding hospitals, doctors, and booking appointments seamlessly.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Patients */}
          <div>
            <h4 className="font-semibold mb-4">For Patients</h4>
            <ul className="space-y-2">
              {forPatients.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <Phone className="h-4 w-4 mt-0.5 text-primary-light" />
                <div>
                  <p>Toll Free: 1800-123-4567</p>
                  <p>Support: +91 98765 43210</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4 mt-0.5 text-primary-light" />
                <span>support@medibook.in</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4 mt-0.5 text-primary-light" />
                <span>
                  MediBook Healthcare Pvt. Ltd.<br />
                  Cyber City, Gurugram, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            © 2024 MediBook. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
