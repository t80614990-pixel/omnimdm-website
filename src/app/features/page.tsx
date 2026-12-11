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
    summary: "A connected view of the devices your organization relies on.",
    description:
      "OmniMDM is being designed to bring the everyday work of Android device administration into a clear, centralized experience. Planned workflows include organizing managed devices and understanding their management state.",
    bullets: [
      "Central device inventory",
      "Device assignment and organization",
      "At-a-glance management status",
    ],
  },
  {
    id: "application-management",
    number: "02",
    icon: Blocks,
    title: "Application management",
    summary: "A more considered way to organize work apps.",
    description:
      "The platform direction includes tools for structuring application availability across managed devices. These workflows are still in development and are not currently available.",
    bullets: [
      "App catalog organization",
      "Application assignment workflows",
      "Clear visibility into intended app availability",
    ],
  },
  {
    id: "security-compliance",
    number: "03",
    icon: LockKeyhole,
    title: "Security & compliance",
    summary: "Make device expectations easier to understand.",
    description:
      "OmniMDM plans to give administrators a practical place to define and review device settings. No security certifications or compliance outcomes are claimed by this website.",
    bullets: [
      "Policy organization",
      "Security setting visibility",
      "Compliance-oriented administration workflows",
    ],
  },
  {
    id: "notifications",
    number: "04",
    icon: BellRing,
    title: "Enterprise notifications",
    summary: "Keep operational communication in view.",
    description:
      "Enterprise notifications are part of the planned product direction. The details and availability of this capability are still being developed.",
    bullets: [
      "Centralized operational notices",
      "Administrator-facing updates",
      "A clear record of relevant messages",
    ],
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
            OmniMDM is being built around the needs of Android device
            administration. The following capabilities are planned and are
            currently <strong>In Development</strong>.
          </p>
          <div className="page-hero-actions">
            <Link className="button button-primary" href="/contact">
              Contact Us <ArrowRight size={17} />
            </Link>
            <span className="page-hero-aside">No features listed here are represented as currently available.</span>
          </div>
        </div>
      </section>
      <section className="section feature-list-section">
        <div className="container">
          <SectionHeading
            eyebrow="PRODUCT AREAS"
            title="Designed around the work that matters."
            description="A focused set of product areas, with availability stated clearly."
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
                    <ul className="feature-bullets">
                      {feature.bullets.map((bullet) => (
                        <li key={bullet}><span />{bullet}</li>
                      ))}
                    </ul>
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
