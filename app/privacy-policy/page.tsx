import type { Metadata } from "next";
import LegalPageLayout from "../components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy (DPDP Act Compliant) | Bharat CFD Solutions",
  description:
    "DPDP Act 2023 & Indian IT Act compliant Privacy Policy of Bharat CFD Solutions detailing data notice, consent withdrawal, rights, and grievance redressal.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "BHARAT CFD Solutions",
    title: "Privacy Policy (DPDP Act Compliant) | Bharat CFD Solutions",
    description:
      "How Bharat CFD Solutions processes personal data under the Digital Personal Data Protection Act, 2023 and Indian IT Rules.",
    url: "/privacy-policy",
    images: ["/images/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Bharat CFD Solutions",
    description:
      "Privacy Policy, DPDP Act 2023 notice, Data Principal rights, and Grievance Desk details.",
    images: ["/images/logo.png"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      titleMain="Privacy"
      titleHighlight="Policy"
      subtitle="Published in alignment with India's Digital Personal Data Protection (DPDP) Act, 2023, the Information Technology Act, 2000, and applicable cybersecurity directives."
      breadcrumbCurrent="Privacy Policy"
      canonicalPath="/privacy-policy"
      lastUpdated="December 2026"
      contactBoxTitle="Questions About Your Data or Consent Withdrawal?"
    >
      <div className="policy-section">
        <h2>Statutory Notice &amp; Data Fiduciary Overview</h2>
        <p>
          <strong>BHARAT CFD Solutions</strong> (&quot;we&quot;, &quot;us&quot;,
          or &quot;Data Fiduciary&quot;), headquartered at 1701, Plumeria, 3/1,
          Rt Nagar, Richards Town, Bengaluru, Karnataka 560005, India, respects
          the privacy of every visitor, architect, MEP consultant, developer, and
          client (&quot;Data Principal&quot;).
        </p>
        <p>
          This Privacy Policy serves as our transparent itemized notice under{" "}
          <strong>Section 5 of the Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>{" "}
          and aligns with the{" "}
          <strong>Information Technology Act, 2000</strong> (Sections 43A and 72A)
          and applicable Indian government directives.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">1</span> Personal Data Collected &amp; Specific Purpose (DPDP Sections 4 &amp; 5)
        </h3>
        <p>
          We collect only personal data that is strictly necessary to evaluate
          and respond to your engineering consultancy enquiry:
        </p>
        <ul>
          <li>Full name, business/work email address, and telephone number</li>
          <li>Service category requested (Fire CFD, HVAC, Smoke Control, ASET, etc.)</li>
          <li>Project brief, architectural scope, and messages shared voluntarily via our contact form, email, phone, or WhatsApp</li>
        </ul>
        <p>
          We do <strong>not</strong> collect sensitive financial passwords,
          payment card credentials, Aadhaar numbers, or biometric data on public
          website enquiry forms. Standard web server technical logs (such as IP
          address, timestamp, and requested path) may be recorded strictly for
          security, abuse prevention, and operational reliability.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">2</span> Consent &amp; Right to Withdraw Consent (DPDP Section 6)
        </h3>
        <p>
          Personal data submitted via our website consultation form is processed
          based on your <strong>free, specific, informed, unconditional, and unambiguous affirmative consent</strong>{" "}
          recorded via an explicit opt-in checkbox prior to submission, or for
          legitimate engagement fulfillment at your request (Section 7).
        </p>
        <p>
          You have the statutory right to <strong>withdraw your consent at any time</strong>{" "}
          with ease by emailing{" "}
          <strong>info@bharatcfdsolution.com</strong> with the subject line{" "}
          <em>&quot;Consent Withdrawal Request&quot;</em>. Withdrawal does not
          affect the lawfulness of processing carried out prior to withdrawal,
          after which active follow-up processing will cease unless retention is
          mandated by Indian law.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">3</span> Cookies &amp; Essential Technical Functionality
        </h3>
        <p>
          Our website operates with minimal essential technical delivery and
          does not deploy third-party behavioral advertising trackers or cross-site
          marketing profiles.
        </p>
        <div className="info-box">
          <p>
            You may configure or clear browser storage and cookies anytime via
            your browser settings without losing access to engineering guides,
            case studies, or public compliance pages.
          </p>
        </div>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">4</span> Disclosure &amp; Data Processors (DPDP Section 8 &amp; Section 11)
        </h3>
        <p>
          We do not sell, rent, or monetize personal data. Information is shared
          strictly on a need-to-know basis with:
        </p>
        <ul>
          <li>
            Trusted hosting and mail-delivery infrastructure providers acting as
            Data Processors solely to transmit enquiry emails and serve website
            content under confidentiality controls
          </li>
          <li>
            Statutory, judicial, or regulatory authorities in India when strictly
            required under an enforceable legal mandate
          </li>
        </ul>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">5</span> Security Safeguards &amp; CERT-In Alignment (IT Act Sections 43A &amp; 70B)
        </h3>
        <p>
          In accordance with <strong>Section 8(5) of the DPDP Act</strong> and{" "}
          <strong>Reasonable Security Practices</strong> under the IT Act, 2000,
          we implement TLS/HTTPS encryption in transit, authenticated mail
          transport (SMTP over TLS), security HTTP response headers, and
          access-restricted internal enquiry handling to guard against personal
          data breaches.
        </p>
        <p>
          Operational security logs and cyber-incident escalation protocols are
          maintained in alignment with applicable guidelines issued by{" "}
          <strong>CERT-In</strong> under Section 70B of the Information Technology
          Act, 2000. In the event of any verified personal data breach affecting
          Data Principals, mandatory notifications will be issued as required
          under Indian law.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">6</span> Data Retention &amp; Erasure (DPDP Section 8(7))
        </h3>
        <p>
          Personal data is erased as soon as it is reasonable to assume that the
          specified purpose for collection is no longer being served—or upon
          verified withdrawal of consent/erasure request—except where retention
          is legally required for active engineering contracts, tax/GST accounting
          statutes, or regulatory audit obligations in India.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">7</span> Rights &amp; Duties of Data Principals (DPDP Sections 11–15)
        </h3>
        <p>
          Under the DPDP Act, 2023, you may exercise the following statutory
          rights free of charge by writing to our Grievance Desk:
        </p>
        <ul>
          <li>
            <strong>Right to Access Information (Section 11):</strong> Obtain a
            summary of your personal data processed by us and the identities of
            Data Processors with whom it has been shared
          </li>
          <li>
            <strong>Right to Correction &amp; Erasure (Section 12):</strong>{" "}
            Request correction of inaccurate data, completion of incomplete
            fields, updating of records, or erasure where retention is no longer
            legally required
          </li>
          <li>
            <strong>Right of Grievance Redressal (Section 13):</strong> Seek
            timely resolution of any privacy or processing concern through our
            internal Grievance Desk prior to escalating to the Data Protection
            Board of India
          </li>
          <li>
            <strong>Right to Nominate (Section 14):</strong> Nominate an
            individual to exercise your DPDP rights in the event of death or
            incapacity
          </li>
        </ul>
        <p>
          <strong>Duties Under Section 15:</strong> While interacting with our
          website, users must provide authentic contact details, avoid
          impersonating another person, and refrain from registering false or
          frivolous complaints.
        </p>
      </div>

      <div id="grievance-redressal" className="policy-section scroll-mt-24">
        <h3 className="numbered">
          <span className="sec-num">8</span> Grievance Redressal Officer &amp; DPBI Escalation (DPDP Section 13)
        </h3>
        <p>
          In compliance with Section 8(9) and Section 13 of the DPDP Act, 2023,
          questions, consent withdrawals, access/erasure requests, and privacy
          grievances may be addressed to our designated Privacy &amp; Grievance
          Desk:
        </p>
        <div className="info-box">
          <p>
            <strong>Designated Contact / Grievance Desk:</strong> Privacy &amp;
            Grievance Officer Desk — BHARAT CFD Solutions
            <br />
            <strong>Address:</strong> 1701, Plumeria, 3/1, Rt Nagar, Richards
            Town, Bengaluru, Karnataka 560005, India
            <br />
            <strong>Email:</strong> info@bharatcfdsolution.com
            <br />
            <strong>Telephone:</strong> +91 9122540666
          </p>
        </div>
        <p>
          We respond promptly within statutory timelines prescribed under DPDP
          Rules. Pursuant to <strong>Section 13(3) of the DPDP Act</strong>, if
          a grievance remains unresolved after exhausting this internal redressal
          mechanism, a Data Principal may lodge a complaint with the{" "}
          <strong>Data Protection Board of India (DPBI)</strong> in the manner
          prescribed by the Central Government.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">9</span> Protection of Children (DPDP Section 9)
        </h3>
        <p>
          Consistent with Section 9 of the DPDP Act, our B2B engineering
          consultancy services are intended for adults aged 18 years and above. We
          do not knowingly collect or process personal data of children under 18
          without verifiable parental or lawful guardian consent.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">10</span> Cross-Border Processing &amp; Policy Updates
        </h3>
        <p>
          Data processing complies with Central Government notifications issued
          under Section 16 of the DPDP Act regarding cross-border transfer
          restrictions. Any updates to this notice will be reflected via the
          &quot;Last Updated&quot; date above.
        </p>
      </div>
    </LegalPageLayout>
  );
}
