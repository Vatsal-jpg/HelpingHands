import { Link } from "react-router-dom";
import { Heart, Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-accent" />
              <span className="text-xl font-bold">Helping Hands</span>
            </div>
            <p className="text-sm opacity-80">
              Empowering communities through volunteering, donations, and meaningful connections.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/what-we-do" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  What We Do
                </Link>
              </li>
              <li>
                <Link to="/guide" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  Guide
                </Link>
              </li>
              <li>
                <Link to="/donate" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="font-semibold mb-4">Get Involved</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/auth/role-selection?mode=signup" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  Become a Volunteer
                </Link>
              </li>
              <li>
                <Link to="/auth/role-selection?mode=signup" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  Register as Donor
                </Link>
              </li>
              <li>
                <Link to="/auth/role-selection?mode=signup" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  NGO Partnership
                </Link>
              </li>
              <li>
                <Link to="/auth/role-selection?mode=signup" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                  Corporate CSR
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Connect With Us</h3>
            <div className="flex gap-4 mb-4">
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm opacity-80">
              <Mail className="w-4 h-4" />
              <span>contact@helpinghands.org</span>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm opacity-80">
          <p>© 2025 Helping Hands. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
