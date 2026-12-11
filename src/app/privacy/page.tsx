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
          website and its contact form only. It does not cover any separate
          MDM product or service.
        </p>
        <div className="legal-content">
          <section>
            <h2>Information you send through the contact form</h2>
            <p>
              If you use the form, we receive the name, email address, subject,
              and message you provide. When contact delivery is configured,
              the form sends this information to Resend for delivery to
              contact@omnimdm.store. Your email address is included as the
              reply-to address so we can respond. If delivery is not
              configured, the form will display an error and will not send
              your message. Please do not send passwords, payment details, or
              other sensitive information through the form.
            </p>
          </section>
          <section>
            <h2>How form information is used and retained</h2>
            <p>
              When sent, form information is used to respond to your inquiry
              and is processed by Resend to deliver your message. This website
              does not store form submissions in its own database. Resend and
              the recipient&apos;s email provider may retain messages or delivery
              records under their own terms and retention practices.
            </p>
          </section>
          <section>
            <h2>Technical information</h2>
            <p>
              The hosting provider may process technical request information,
              such as IP address, request time, requested page, and browser
              details, to deliver and protect the website. The exact data,
              purpose, storage location, and retention period depend on the
              hosting provider and deployment configuration.
            </p>
          </section>
          <section>
            <h2>Cookies and similar technologies</h2>
            <p>
              No analytics, advertising, or marketing cookie tools have been
              intentionally added to this website. The hosting or delivery
              provider may use strictly technical mechanisms to operate its
              service; those depend on the deployment configuration.
            </p>
          </section>
          <section>
            <h2>Service providers</h2>
            <p>
              The website uses hosting and email-delivery providers to operate
              the site and deliver contact messages. Those providers may
              process information in the regions where they operate and under
              their own privacy terms.
            </p>
          </section>
          <section>
            <h2>Retention and security</h2>
            <p>
              Contact messages are retained in the recipient&apos;s email system
              according to its retention practices. Retention periods and
              security controls for technical logs are determined by the
              hosting configuration and provider. Do not use the contact form
              to transmit information that requires a protected channel.
            </p>
          </section>
          <section>
            <h2>Your privacy rights</h2>
            <p>
              Depending on your location and applicable law, you may have
              rights to request access to, correction of, or deletion of
              personal information, or to object to or restrict certain
              processing. To make a privacy request about information sent
              through this website, email contact@omnimdm.store.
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
              Questions or requests about this policy can be sent to{" "}
              <a href="mailto:contact@omnimdm.store">contact@omnimdm.store</a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
