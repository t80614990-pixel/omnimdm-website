import type { Metadata } from "next";
import {
  ArrowRight,
  BellRing,
  Blocks,
  LockKeyhole,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { StatusBadge } from "@/components/status-badge";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Platform Features",
  description:
    "Explore the device, application, security, and notification capabilities planned for the OmniMDM platform.",
  openGraph: {
    title: "OmniMDM Platform Features",
    description:
      "Explore the product direction for Android device management with OmniMDM.",
    url: "/features",
  },
};

const features = [
  {
    id: "device-management",
    number: "01",
    icon: Smartphone,
    title: "Device management",
    summary: "Android device administration for organizations.",
    description:
      "This is a product area on the OmniMDM platform. Contact us to confirm which device-management capabilities are currently implemented and available.",
  },
  {
    id: "application-management",
    number: "02",
    icon: Blocks,
    title: "Application management",
    summary: "Application management for managed Android environments.",
    description:
      "This is a product area on the OmniMDM platform. Contact us to confirm which application-management capabilities are currently implemented and available.",
  },
  {
    id: "security-compliance",
    number: "03",
    icon: LockKeyhole,
    title: "Security & compliance",
    summary: "Security and compliance for managed Android environments.",
    description:
      "This is a product area on the OmniMDM platform. Contact us to confirm its current scope and availability. No security certifications or compliance outcomes are claimed by this website.",
  },
  {
    id: "notifications",
    number: "04",
    icon: BellRing,
    title: "Enterprise notifications",
    summary: "Operational communication for device administrators.",
    description:
      "This is a product area on the OmniMDM platform. Contact us to confirm which notification capabilities are currently implemented and available.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> PLATFORM</div>
          <h1>One platform.<br /><span>A clearer direction.</span></h1>
          <p>
            OmniMDM focuses on Android device administration. The areas below
            describe product categories; contact us to confirm the current
            scope and availability of each capability.
          </p>
          <div className="page-hero-actions">
            <Link className="button button-primary" href="/contact">
              Contact Us <ArrowRight size={17} />
            </Link>
            <span className="page-hero-aside">Availability should be confirmed before relying on a specific capability.</span>
          </div>
        </div>
      </section>
      <section className="section feature-list-section">
        <div className="container">
          <SectionHeading
            eyebrow="PRODUCT AREAS"
            title="Designed around the work that matters."
            description="These product areas are not a guarantee that every capability is currently available."
          />
          <div className="feature-list">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="feature-detail" id={feature.id} key={feature.id}>
                  <div className="feature-detail-side">
                    <span className="feature-detail-number">{feature.number}</span>
                    <span className="feature-detail-icon"><Icon size={22} strokeWidth={1.6} /></span>
                  </div>
                  <div className="feature-detail-content">
                    <div className="feature-detail-heading">
                      <div>
                        <h2>{feature.title}</h2>
                        <p className="feature-summary">{feature.summary}</p>
                      </div>
                      <StatusBadge />
                    </div>
                    <p className="feature-description">{feature.description}</p>
                    <p className="feature-availability-note">
                      Availability: confirm with OmniMDM
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section page-cta-section">
        <div className="container page-cta">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> HAVE A QUESTION?</div>
            <h2>Let’s talk about your<br />device management goals.</h2>
          </div>
          <Link className="button button-primary" href="/contact">
            Contact OmniMDM <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
