import type { Metadata } from "next";
import { ArrowRight, MessageSquareText } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact OmniMDM",
  description:
    "Find current inquiry information for OmniMDM, an Android device management platform in development.",
  openGraph: {
    title: "Contact OmniMDM",
    description:
      "Get in touch with OmniMDM about the platform and its development.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero contact-page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> CONTACT</div>
          <h1>Let’s start a<br /><span>conversation.</span></h1>
          <p>
            We welcome interest in the OmniMDM platform and its development.
          </p>
        </div>
      </section>
      <section className="section contact-details-section">
        <div className="container contact-details-grid">
          <div className="contact-details-copy">
            <span className="contact-details-icon"><MessageSquareText size={22} /></span>
            <h2>We’re preparing our<br />public contact channel.</h2>
            <p>
              A public email address or inquiry form has not been configured
              for this website yet. We don’t want to publish contact details
              that have not been verified.
            </p>
            <p className="contact-details-note">
              Please check back for updated inquiry information.
            </p>
          </div>
          <aside className="contact-info-card">
            <div className="contact-info-top">
              <span className="contact-info-label">OMNIMDM</span>
              <span className="contact-info-status"><span /> In Development</span>
            </div>
            <div className="contact-info-divider" />
            <p>Android Enterprise<br />device management</p>
            <Link className="text-link" href="/features">
              Explore the platform <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      </section>
      <section className="section contact-related-section">
        <div className="container contact-related">
          <span>Want to learn more while we prepare our contact channel?</span>
          <Link href="/about">About OmniMDM <ArrowRight size={15} /></Link>
        </div>
      </section>
    </>
  );
}
