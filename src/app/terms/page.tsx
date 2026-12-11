import Link from "next/link";

export default function TermsPage() {
  return (
    <section className="section legal-section">
      <div className="container legal-container">
        <div className="eyebrow"><span className="eyebrow-dot" /> LEGAL</div>
        <h1>Terms of <span>service.</span></h1>
        <p className="legal-intro">
          Effective 11 December 2026. These terms apply to the OmniMDM public
          information website only. They are not terms for access to or use of
          a separate MDM product or service.
        </p>
        <div className="legal-content">
          <section>
            <h2>Using this website</h2>
            <p>
              By accessing this website, you agree to use it lawfully and in a
              way that does not interfere with its operation or other
              visitors. If you do not agree to these terms, please do not use
              the website.
            </p>
          </section>
          <section>
            <h2>Website information</h2>
            <p>
              Website content is provided for general information. Product
              descriptions do not guarantee that a particular capability is
              implemented, available, or suitable for your requirements.
              Contact OmniMDM to confirm current product scope and
              availability before making a decision based on a capability.
            </p>
          </section>
          <section>
            <h2>Contact submissions</h2>
            <p>
              Information submitted through the contact form is used to
              respond to your inquiry and is handled as described in our{" "}
              <Link href="/privacy">Privacy Policy</Link>. Do not send
              confidential or sensitive information through the form.
            </p>
          </section>
          <section>
            <h2>Intellectual property</h2>
            <p>
              Website text, design, graphics, and branding may be protected by
              intellectual-property laws. These terms do not grant you
              ownership of or a license to use any brand, mark, or content
              beyond ordinary personal access to the website.
            </p>
          </section>
          <section>
            <h2>Third-party services and links</h2>
            <p>
              The website may rely on third-party hosting and email-delivery
              services, or link to external websites. Those services and
              websites are governed by their own terms and policies. OmniMDM
              does not control their content or practices.
            </p>
          </section>
          <section>
            <h2>Availability and disclaimers</h2>
            <p>
              The website is provided on an informational basis and may be
              changed, interrupted, or withdrawn. To the extent permitted by
              applicable law, no guarantee is made that the website will
              always be available, error-free, or complete. Nothing in these
              terms limits rights or liability that cannot lawfully be
              limited.
            </p>
          </section>
          <section>
            <h2>Changes to these terms</h2>
            <p>
              These terms may be updated when the website or its practices
              change. The effective date above will be revised when an update
              is published. Continued use of the website after a change means
              you are using the current version.
            </p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>
              Questions about these terms can be sent to{" "}
              <a href="mailto:contact@omnimdm.store">contact@omnimdm.store</a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
