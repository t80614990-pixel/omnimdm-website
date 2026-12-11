import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

const footerLinks = [
  { label: "Platform", href: "/#platform" },
  { label: "Features", href: "/features" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Link className="brand" href="/" aria-label="OmniMDM home">
              <BrandMark />
              <span className="brand-wordmark">OMNI<span>MDM</span></span>
            </Link>
            <p>Android device management<br />for organizations.</p>
          </div>
          <div className="footer-links-column">
            <span className="footer-label">EXPLORE</span>
            {footerLinks.map((link) => (
              <Link href={link.href} key={link.label}>{link.label}</Link>
            ))}
          </div>
          <div className="footer-links-column footer-contact-column">
            <span className="footer-label">GET IN TOUCH</span>
            <p>For questions and product inquiries, email our team.</p>
            <a className="footer-contact-link" href="mailto:contact@omnimdm.store">
              contact@omnimdm.store
            </a>
            <Link className="footer-contact-link" href="/contact">
              Contact form <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 OmniMDM. All rights reserved.</span>
          <span className="footer-bottom-note">Android device management.</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
