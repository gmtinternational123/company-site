import { Link } from "react-router-dom";
import logo from "../assets/gmt-logo.png";
import { contactInfo } from "../data/products";

export default function Footer() {
  return (
    <footer className="bg-brand-bg text-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12 grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="GMT International logo" className="h-12 w-12 rounded-full object-cover" />
            <div>
              <div className="font-display font-semibold">GMT International</div>
              <div className="text-xs text-brand-gold-light">{contactInfo.businessName}</div>
            </div>
          </div>
          <p className="text-sm text-brand-cream/80">
            Your trusted partner in premium printing materials — stamping foils, inks, varnishes, UV & IR
            lamps and silicone rubber products for the print and packaging industry.
          </p>
        </div>

        <div>
          <h3 className="font-display font-semibold text-brand-gold-light mb-3">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-brand-gold-light hover:translate-x-0.5 inline-block transition-all">Home</Link></li>
            <li><Link to="/about" className="hover:text-brand-gold-light hover:translate-x-0.5 inline-block transition-all">About Us</Link></li>
            <li><Link to="/products" className="hover:text-brand-gold-light hover:translate-x-0.5 inline-block transition-all">Products</Link></li>
            <li><Link to="/contact" className="hover:text-brand-gold-light hover:translate-x-0.5 inline-block transition-all">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-semibold text-brand-gold-light mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm text-brand-cream/90">
            <li>{contactInfo.address}</li>
            <li>
              <a href={`tel:${contactInfo.phoneHref}`} className="hover:text-brand-gold-light hover:translate-x-0.5 inline-block transition-all">
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <a
                href={contactInfo.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-gold-light hover:translate-x-0.5 inline-block transition-all"
              >
                {contactInfo.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-cream/10">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-brand-cream/60 flex flex-wrap justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} GMT International — {contactInfo.businessName}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
