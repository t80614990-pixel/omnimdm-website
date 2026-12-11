import type { Metadata } from "next";
import { ArrowRight, Mail, MessageSquareText } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";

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
            Questions about OmniMDM? Send us a message or email our team
            directly.
          </p>
        </div>
      </section>
      <section className="section contact-details-section">
        <div className="container contact-details-grid">
          <div className="contact-details-copy">
            <span className="contact-details-icon"><MessageSquareText size={22} /></span>
            <h2>Get in touch with<br />the OmniMDM team.</h2>
            <p>
              Use the form to send an inquiry. For the latest verified
              information about product capabilities and availability, please
              contact us directly.
            </p>
            <a className="contact-email" href="mailto:contact@omnimdm.store">
              <Mail size={17} />
              contact@omnimdm.store
            </a>
            <p className="contact-details-note">
              When configured, the form sends messages through Resend. See our{" "}
              <Link href="/privacy">Privacy Policy</Link> for details.
            </p>
          </div>
          <div className="contact-form-card">
            <div className="contact-form-heading">
              <span className="contact-form-kicker">CONTACT FORM</span>
              <h2>Send us a message</h2>
              <p>All fields are required.</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="section contact-related-section">
        <div className="container contact-related">
          <span>Learn more about OmniMDM and its product areas.</span>
          <Link href="/about">About OmniMDM <ArrowRight size={15} /></Link>
        </div>
      </section>
    </>
  );
}
