import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Blocks,
  Check,
  Fingerprint,
  LockKeyhole,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { SectionHeading } from "@/components/section-heading";
import { BrandMark } from "@/components/brand-mark";

const platformAreas = [
  {
    number: "01",
    icon: Smartphone,
    title: "Device management",
    description:
      "A central place to shape how organization-owned Android devices are prepared, assigned, and managed.",
    href: "/features#device-management",
  },
  {
    number: "02",
    icon: Blocks,
    title: "Application management",
    description:
      "A considered foundation for organizing work apps and the experiences available on managed devices.",
    href: "/features#application-management",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Security & compliance",
    description:
      "A roadmap for bringing device settings and security requirements into one manageable view.",
    href: "/features#security-compliance",
  },
  {
    number: "04",
    icon: BellRing,
    title: "Enterprise notifications",
    description:
      "A planned way to share timely operational information with the people responsible for devices.",
    href: "/features#notifications",
  },
];

const reasons = [
  {
    icon: Fingerprint,
    title: "Designed around Android",
    description:
      "A focused product direction for organizations that manage Android devices at work.",
  },
  {
    icon: Blocks,
    title: "One clear direction",
    description:
      "Device, app, and policy management are being shaped as connected parts of one platform.",
  },
  {
    icon: LockKeyhole,
    title: "Built with care",
    description:
      "A deliberate approach to clarity, security, and the practical needs of IT teams.",
  },
];

function DashboardPreview() {
  return (
    <div
      className="product-visual"
      aria-label="Illustrative concept preview of the OmniMDM platform"
      role="img"
    >
      <div className="visual-orbit visual-orbit-one" />
      <div className="visual-orbit visual-orbit-two" />
      <div className="dashboard-window">
        <div className="dashboard-sidebar">
          <div className="dashboard-brand">
            <BrandMark className="brand-mark-small" />
          </div>
          <div className="dashboard-side-item active">
            <Blocks size={15} />
            <span>Overview</span>
          </div>
          <div className="dashboard-side-item">
            <Smartphone size={15} />
            <span>Devices</span>
          </div>
          <div className="dashboard-side-item">
            <Blocks size={15} />
            <span>Applications</span>
          </div>
          <div className="dashboard-side-item">
            <ShieldCheck size={15} />
            <span>Policies</span>
          </div>
        </div>
        <div className="dashboard-content">
          <div className="dashboard-topbar">
            <div className="dashboard-breadcrumb">
              <span>Workspace</span>
              <span className="dashboard-breadcrumb-divider">/</span>
              <strong>Overview</strong>
            </div>
            <div className="dashboard-top-actions">
              <div className="dashboard-search">
                <Search size={11} />
                <span>Search workspace</span>
                <kbd>Ctrl K</kbd>
              </div>
              <div className="dashboard-notice"><BellRing size={13} /></div>
            </div>
            <div className="dashboard-avatar">O</div>
          </div>
          <div className="dashboard-heading">
            <div>
              <span className="dashboard-kicker">YOUR WORKSPACE</span>
              <h2>Fleet overview</h2>
              <p>Illustrative management workspace</p>
            </div>
            <span className="preview-chip">In Development</span>
          </div>
          <div className="dashboard-cards">
            <div className="dashboard-card">
              <span className="dashboard-card-label">Managed devices</span>
              <div className="skeleton-line skeleton-line-medium" />
              <div className="skeleton-line skeleton-line-tiny" />
              <div className="dashboard-card-icon">
                <Smartphone size={15} />
              </div>
            </div>
            <div className="dashboard-card">
              <span className="dashboard-card-label">App assignments</span>
              <div className="skeleton-line skeleton-line-medium" />
              <div className="skeleton-line skeleton-line-tiny" />
              <div className="dashboard-card-icon dashboard-card-icon-purple">
                <Blocks size={15} />
              </div>
            </div>
          </div>
          <div className="dashboard-list">
            <div className="dashboard-list-header">
              <span>PLANNED WORKSPACE AREAS</span>
              <span>STATUS</span>
            </div>
            <div className="dashboard-list-row">
              <span className="device-dot"><Smartphone size={13} /></span>
              <span>Device controls</span>
              <span className="row-status">In Development</span>
            </div>
            <div className="dashboard-list-row">
              <span className="device-dot device-dot-purple"><Blocks size={13} /></span>
              <span>App management</span>
              <span className="row-status">In Development</span>
            </div>
            <div className="dashboard-list-row">
              <span className="device-dot device-dot-green"><ShieldCheck size={13} /></span>
              <span>Security policies</span>
              <span className="row-status">In Development</span>
            </div>
          </div>
        </div>
      </div>
      <div className="phone-frame phone-frame-back" aria-hidden="true">
        <div className="phone-screen phone-screen-muted">
          <div className="phone-speaker" />
          <div className="phone-topline" />
          <div className="phone-icon-grid">
            <span><Smartphone size={15} /></span>
            <span><ShieldCheck size={15} /></span>
            <span><Blocks size={15} /></span>
            <span><BellRing size={15} /></span>
          </div>
          <div className="phone-home-indicator" />
        </div>
      </div>
      <div className="phone-frame phone-frame-front" aria-hidden="true">
        <div className="phone-screen">
          <div className="phone-speaker" />
          <div className="phone-screen-top">
            <span>Workspace</span>
            <span className="phone-status-dot" />
          </div>
          <div className="phone-feature-icon"><ShieldCheck size={22} /></div>
          <div className="phone-skeleton phone-skeleton-wide" />
          <div className="phone-skeleton phone-skeleton-narrow" />
          <div className="phone-feature-card">
            <span className="phone-feature-mini"><Smartphone size={13} /></span>
            <span>Managed device</span>
            <ArrowRight size={13} />
          </div>
          <div className="phone-home-indicator" />
        </div>
      </div>
      <div className="visual-note">
        <span className="visual-note-icon"><Check size={14} /></span>
        <span>Illustrative interface</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> ANDROID DEVICE MANAGEMENT</div>
            <h1>Complete Control.<br /><span>Smarter Device</span><br />Management.</h1>
            <p className="hero-description">
              Manage, secure, and monitor Android devices through one
              centralized management platform.
            </p>
            <p className="hero-disclaimer">
              OmniMDM is in development. Explore the product direction.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/features">
                Explore Platform <ArrowRight size={17} />
              </Link>
              <Link className="button button-secondary" href="/contact">
                Contact Us <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="hero-note">
              <span className="hero-note-rule" />
              <span>One platform. A clearer view of your fleet.</span>
            </div>
          </div>
          <DashboardPreview />
        </div>
        <div className="container hero-bottom">
          <span className="hero-bottom-label">A focused platform direction</span>
          <span className="hero-bottom-line" />
          <span className="hero-bottom-label">Android Enterprise device management</span>
        </div>
      </section>

      <section className="section section-overview" id="platform">
        <div className="container">
          <SectionHeading
            eyebrow="THE PLATFORM"
            title={<>A more intentional way<br />to manage devices.</>}
            description="OmniMDM is being developed as a centralized platform for Android device operations. The capabilities below describe the product direction—not features currently available."
            align="center"
          />
          <div className="platform-grid">
            {platformAreas.map((area) => {
              const Icon = area.icon;
              return (
                <Link className="platform-card" href={area.href} key={area.number}>
                  <div className="platform-card-top">
                    <span className="platform-icon"><Icon size={20} strokeWidth={1.7} /></span>
                    <span className="platform-number">{area.number}</span>
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <div className="platform-card-bottom">
                    <StatusBadge />
                    <ArrowUpRight className="platform-arrow" size={17} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-why">
        <div className="container why-layout">
          <div className="why-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> WHY OMNIMDM</div>
            <h2>Purpose-built for<br />the work behind<br /><span>every device.</span></h2>
            <p>
              Managing a fleet should feel more considered than a collection
              of disconnected tasks. OmniMDM is being shaped around a clear,
              practical experience for the teams who keep devices ready for work.
            </p>
            <Link className="text-link" href="/about">
              Get to know OmniMDM <ArrowRight size={16} />
            </Link>
          </div>
          <div className="reason-list">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div className="reason-item" key={reason.title}>
                  <div className="reason-index">0{index + 1}</div>
                  <div className="reason-icon"><Icon size={19} strokeWidth={1.7} /></div>
                  <div className="reason-content">
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </div>
                  <ArrowUpRight className="reason-arrow" size={17} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-about" id="about">
        <div className="container about-panel">
          <div className="about-mark" aria-hidden="true">
              <BrandMark className="brand-mark-large" />
          </div>
          <div className="about-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> ABOUT OMNIMDM</div>
            <h2>Technology should<br />make operations feel <span>simpler.</span></h2>
            <p>
              OmniMDM is an Android Enterprise device management platform in
              development. Our focus is a straightforward, connected way for
              organizations to approach the management of their work devices.
            </p>
            <Link className="text-link" href="/about">
              More about us <ArrowRight size={16} />
            </Link>
          </div>
          <div className="about-side-note">
            <span className="about-side-number">01</span>
            <span>Clarity in every<br />device decision.</span>
          </div>
        </div>
      </section>

      <section className="section section-contact" id="contact">
        <div className="container contact-panel">
          <div className="contact-orb contact-orb-one" aria-hidden="true" />
          <div className="contact-orb contact-orb-two" aria-hidden="true" />
          <div className="contact-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> START A CONVERSATION</div>
            <h2>Let’s talk about<br />what comes <span>next.</span></h2>
            <p>
              Interested in following OmniMDM as the platform takes shape?
              Visit our contact page for current inquiry information.
            </p>
          </div>
          <Link className="button button-primary contact-button" href="/contact">
            Contact OmniMDM <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
