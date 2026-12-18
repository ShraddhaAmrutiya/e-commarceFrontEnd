import { FC } from "react";
import { Link } from "react-router-dom";
import { Instagram, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import ResinDripEdge from "./resin/ResinDripEdge";

const WHATSAPP_URL = "https://wa.me/919033094705";
const INSTAGRAM_URL = "https://www.instagram.com/aaraksha_resin__art";
const GOOGLE_URL = "https://share.google/zVsWuubvu3dGUWGbM";

const Footer: FC = () => {
  return (
    <footer id="contact" className="relative mt-8 border-t border-[var(--border)] bg-[var(--bg-alt)]/60">
      <ResinDripEdge />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-[var(--border)]">
                <img src="/logo1.jpg" alt="Aaraksha Resin Art" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-playfair text-2xl font-bold text-brand-text leading-none">Aaraksha</p>
                <p className="text-[10px] tracking-[0.22em] uppercase text-brand-muted mt-1">Resin Art</p>
              </div>
            </div>
            <p className="text-sm text-brand-muted leading-relaxed max-w-xs">
              Handcrafted resin creations that preserve your most precious memories in timeless, luxurious art.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-brand-muted hover:text-brand-primary hover:border-[var(--accent)] hover:bg-[rgba(201,162,75,0.08)] transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-brand-muted hover:text-brand-primary hover:border-[var(--accent)] hover:bg-[rgba(201,162,75,0.08)] transition-all"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="mailto:araksharesinart@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-brand-muted hover:text-brand-primary hover:border-[var(--accent)] hover:bg-[rgba(201,162,75,0.08)] transition-all"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-brand-text mb-4">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-brand-muted hover:text-brand-primary transition-colors">Home</Link></li>
              <li><Link to="/products" className="text-brand-muted hover:text-brand-primary transition-colors">Collection</Link></li>
              <li><Link to="/categories" className="text-brand-muted hover:text-brand-primary transition-colors">Categories</Link></li>
              <li><a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className="text-brand-muted hover:text-brand-primary transition-colors">Google Reviews</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-brand-text mb-4">Creations</h4>
            <ul className="space-y-3 text-sm text-brand-muted">
              <li>Nameplates</li>
              <li>Wedding Frames</li>
              <li>Flower Preservation</li>
              <li>Resin Clocks</li>
              <li>Mantra Frames</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-brand-text mb-4">Get in touch</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-brand-muted hover:text-brand-primary transition-colors">
                  <Phone size={16} className="mt-0.5 text-brand-accent shrink-0" />
                  <span>+91 90330 94705</span>
                </a>
              </li>
              <li>
                <a href="mailto:araksharesinart@gmail.com" className="flex items-start gap-3 text-brand-muted hover:text-brand-primary transition-colors">
                  <Mail size={16} className="mt-0.5 text-brand-accent shrink-0" />
                  <span>araksharesinart@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-brand-muted">
                <MapPin size={16} className="mt-0.5 text-brand-accent shrink-0" />
                <span>Handcrafted with love in India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted">
          <p>© {new Date().getFullYear()} Aaraksha Resin Art. All rights reserved.</p>
          <p className="font-script text-lg text-brand-accent">Memories, preserved beautifully</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
