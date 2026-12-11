import type { Metadata } from "next";
import { ArrowRight, Compass, Layers3, MoveUpRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About OmniMDM",
  description:
    "Learn about OmniMDM and its focus on a clear, practical Android device management platform.",
  openGraph: {
    title: "About OmniMDM",
    description:
      "A focused product direction for organizations managing Android devices.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> ABOUT OMNIMDM</div>
          <h1>Built for a more<br /><span>thoughtful way forward.</span></h1>
          <p>
            OmniMDM is an Android Enterprise mobile device management platform
            in development, with a focus on bringing clarity to the work of
            managing organization-owned devices.
          </p>
        </div>
      </section>
      <section className="section about-story-section">
        <div className="container about-story-grid">
          <div className="about-story-intro">
            <span className="about-story-index">01 / OUR APPROACH</span>
            <h2>Less friction.<br />More <span>focus.</span></h2>
          </div>
          <div className="about-story-copy">
            <p className="about-story-lead">
              Device management is an important part of how modern teams get
              work done. We believe the tools around it should feel clear,
              connected, and considered.
            </p>
            <p>
              That belief informs the direction of OmniMDM. We are developing a
              platform for Android device administration that brings planned
              workflows for devices, apps, security, and communication into one
              coherent experience.
            </p>
            <p>
              OmniMDM is a product in development. We do not represent the
              capabilities described on this website as live, and we do not
              claim affiliations, certifications, or customer results.
            </p>
          </div>
        </div>
      </section>
      <section className="section about-principles-section">
        <div className="container">
          <div className="about-principles-heading">
            <div className="eyebrow"><span className="eyebrow-dot" /> WHAT GUIDES US</div>
            <h2>Good management starts<br />with a <span>clear view.</span></h2>
          </div>
          <div className="principle-grid">
            <article className="principle-card">
              <span className="principle-icon"><Compass size={21} /></span>
              <h3>Clarity</h3>
              <p>Make complex device operations easier to understand and navigate.</p>
            </article>
            <article className="principle-card">
              <span className="principle-icon"><Layers3 size={21} /></span>
              <h3>Connected thinking</h3>
              <p>Shape device, app, and policy workflows as parts of a complete picture.</p>
            </article>
            <article className="principle-card">
              <span className="principle-icon"><MoveUpRight size={21} /></span>
              <h3>Practical progress</h3>
              <p>Develop with real operational needs in mind, without overpromising.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section page-cta-section">
        <div className="container page-cta">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> NEXT STEP</div>
            <h2>Explore the OmniMDM platform direction.</h2>
          </div>
          <Link className="button button-primary" href="/features">
            Explore Features <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
