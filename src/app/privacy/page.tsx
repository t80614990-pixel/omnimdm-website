import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read how the OmniMDM informational website handles visitor information.",
  openGraph: {
    title: "Privacy Policy | OmniMDM",
    description:
      "Privacy information for the OmniMDM informational website.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <section className="section legal-section">
      <div className="container legal-container">
        <div className="eyebrow"><span className="eyebrow-dot" /> LEGAL</div>
        <h1>Privacy <span>policy.</span></h1>
        <p className="legal-intro">
          Effective 11 December 2026. This policy covers the OmniMDM public
          information website only. It does not cover the separate MDM product
          or any services that may be offered in the future.
        </p>
        <div className="legal-content">
          <section>
            <h2>Information you provide</h2>
            <p>
              This website currently has no account registration, newsletter
              subscription, or contact submission form. It does not ask you
              to submit personal information through its pages. If you contact
              OmniMDM through a separate channel in the future, the information
              handling for that channel will be described separately.
            </p>
          </section>
          <section>
            <h2>Information processed to operate the website</h2>
            <p>
              The hosting provider may process technical request information,
              such as IP address, request time, requested page, and browser
              details, to deliver and protect the website. The exact data,
              purpose, storage location, and retention period depend on the
              hosting provider and deployment configuration.
            </p>
          </section>
          <section>
            <h2>How information is used</h2>
            <p>
              Technical information processed by the hosting environment may
              be used to serve pages, maintain availability, investigate
              errors, and address abuse or security incidents. The website
              does not currently use submitted profile information for
              marketing or automated decision-making.
            </p>
          </section>
          <section>
            <h2>Cookies and similar technologies</h2>
            <p>
              No analytics, advertising, or marketing cookie tools have been
              intentionally added to this website. The hosting or delivery
              provider may use strictly technical mechanisms to operate its
              service; those depend on the final deployment configuration.
            </p>
          </section>
          <section>
            <h2>Service providers and international processing</h2>
            <p>
              The hosting or delivery service may process technical request
              information on infrastructure located in the regions it
              operates. The service, applicable contractual terms, and
              processing locations should be confirmed against the production
              hosting setup.
            </p>
          </section>
          <section>
            <h2>Retention and security</h2>
            <p>
              Retention periods and security controls for technical logs are
              determined by the hosting configuration and provider. OmniMDM
              does not set or represent a specific log-retention period in
              this policy.
            </p>
          </section>
          <section>
            <h2>Your privacy rights</h2>
            <p>
              Depending on your location and applicable law, you may have
              rights to request access to, correction of, or deletion of
              personal information, or to object to or restrict certain
              processing. A verified privacy contact has not yet been
              published; one should be provided before collecting personal
              information directly through this website.
            </p>
          </section>
          <section>
            <h2>Changes to this policy</h2>
            <p>
              This policy may be updated when the website or its hosting
              configuration changes. The effective date at the top of this
              page will be revised when the policy is updated.
            </p>
          </section>
          <section>
            <h2>Privacy contact</h2>
            <p>
              A public privacy contact channel has not yet been configured.
              The responsible organization and verified privacy contact
              details should be published here before the website is used to
              collect personal information.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
