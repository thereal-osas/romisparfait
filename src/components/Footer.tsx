import { Link } from "react-router-dom";
import { MessageCircle, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="container px-4 md:px-8 py-16">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="font-serif text-3xl mb-3">
              Romi's <span className="italic text-accent">Parfait</span>
            </h3>
            <p className="text-primary-foreground/70 italic text-sm max-w-xs">
              Handcrafted parfaits, delivered with love.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-accent">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-coral transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-coral transition-colors">Menu</Link></li>
              <li><Link to="/about" className="hover:text-coral transition-colors">Our Story</Link></li>
              <li><Link to="/order" className="hover:text-coral transition-colors">Order</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-accent">Reach Romi</h4>
            <a
              href="https://wa.me/2347066019235"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-coral text-coral-foreground rounded-full px-5 py-2.5 text-sm font-medium shadow-glow hover:-translate-y-0.5 transition-smooth"
            >
              <MessageCircle size={16} />
              +234 706 601 9235
            </a>
            <div className="flex gap-4 mt-4 text-primary-foreground/70">
              {/* TODO: Owner to confirm Instagram & TikTok handles */}
              <a href="https://instagram.com/romisparfait" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-coral transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/50">
          © 2025 Romi's Parfait. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
