import type { Metadata } from "next";
import LegalPageLayout from "../components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | Bharat CFD Solutions",
  description:
    "Read the Privacy Policy of Bharat CFD Solutions explaining how we collect, use, protect, and safeguard enquiry and project information.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "BHARAT CFD Solutions",
    title: "Privacy Policy | Bharat CFD Solutions",
    description:
      "How Bharat CFD Solutions collects, uses, and protects personal and project enquiry data.",
    url: "/privacy-policy",
    images: ["/images/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Bharat CFD Solutions",
    description:
      "Privacy Policy for Bharat CFD Solutions website and engineering consultancy enquiries.",
    images: ["/images/logo.png"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      titleMain="Privacy"
      titleHighlight="Policy"
      subtitle="Your privacy matters to us. This policy explains how we collect, use, and protect your information when you engage with BHARAT CFD Solutions."
      breadcrumbCurrent="Privacy Policy"
      canonicalPath="/privacy-policy"
      lastUpdated="January 2026"
      contactBoxTitle="Questions about this Privacy Policy?"
    >
      <div className="policy-section">
        <h2>Introduction</h2>
        <p>
          BHARAT CFD Solutions (&quot;we&quot;, &quot;us&quot;, or
          &quot;our&quot;) is committed to protecting your personal information
          and your right to privacy. This Privacy Policy explains how we
          collect, use, disclose, and safeguard your information when you visit
          our website or use our engineering simulation and CFD analysis
          services.
        </p>
        <p>
          By accessing our website or engaging our services, you agree to the
          terms of this Privacy Policy. If you do not agree with the terms of
          this policy, please discontinue use of our website.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">1</span> Information We Collect
        </h3>
        <p>
          We collect information that you voluntarily provide to us when you
          contact us, request a consultation, or submit an enquiry. This may
          include:
        </p>
        <ul>
          <li>Full name, email address, and phone number</li>
          <li>Company name and job title</li>
          <li>Project requirements and technical details you share with us</li>
          <li>
            Any other information you choose to provide in your message or form
            submission
          </li>
        </ul>
        <p>
          We may also automatically collect certain technical information when
          you visit our website, including your IP address, browser type, device
          type, pages visited, and the time and date of your visit. This data is
          collected through standard web analytics tools and is used solely to
          improve site performance.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">2</span> How We Use Your Information
        </h3>
        <p>
          We use the information we collect for the following purposes:
        </p>
        <ul>
          <li>To respond to your enquiries and provide the services you request</li>
          <li>
            To prepare technical proposals, quotations, and project
            documentation
          </li>
          <li>
            To send administrative communications related to your project or
            service
          </li>
          <li>To improve and optimise our website and user experience</li>
          <li>To comply with applicable legal and regulatory obligations</li>
        </ul>
        <p>
          We do not use your personal information for automated decision-making
          or profiling without your explicit consent.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">3</span> Cookies &amp; Tracking Technologies
        </h3>
        <p>
          Our website may use cookies and similar tracking technologies to
          enhance your browsing experience. Cookies are small data files stored
          on your device that help us understand how visitors use our website.
        </p>
        <p>
          You may choose to disable cookies through your browser settings.
          However, please note that disabling cookies may affect the
          functionality of certain parts of our website.
        </p>
        <div className="info-box">
          <p>
            We use Google Analytics to understand website traffic and usage
            patterns. Data collected through Google Analytics is anonymised and
            does not identify individual users.
          </p>
        </div>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">4</span> Disclosure of Your Information
        </h3>
        <p>
          We respect your privacy and do not sell, trade, or rent your personal
          information to third parties. We may share your information only in
          the following circumstances:
        </p>
        <ul>
          <li>
            With trusted service providers who assist us in operating our
            website or delivering services, subject to confidentiality
            agreements
          </li>
          <li>When required by law, court order, or government authority</li>
          <li>
            To protect the rights, property, or safety of BHARAT CFD Solutions,
            our clients, or others
          </li>
          <li>
            In connection with a business merger, acquisition, or transfer of
            assets, with appropriate protections in place
          </li>
        </ul>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">5</span> Data Security
        </h3>
        <p>
          We implement appropriate technical and organisational measures to
          protect your personal information from unauthorised access,
          disclosure, alteration, or destruction. All data transmitted through
          our contact forms is handled securely.
        </p>
        <p>
          While we take reasonable precautions to protect your information, no
          method of electronic transmission or storage is completely secure. We
          cannot guarantee the absolute security of your data.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">6</span> Data Retention
        </h3>
        <p>
          We retain your personal information only for as long as is necessary
          to fulfil the purposes for which it was collected, including providing
          services, meeting legal obligations, resolving disputes, and enforcing
          our agreements.
        </p>
        <p>
          Project-related technical data and communication records are retained
          for a minimum of three years or as required by applicable law,
          whichever is longer.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">7</span> Your Rights
        </h3>
        <p>
          Depending on your location, you may have the following rights with
          respect to your personal data:
        </p>
        <ul>
          <li>
            The right to access the personal information we hold about you
          </li>
          <li>
            The right to request correction of inaccurate or incomplete
            information
          </li>
          <li>
            The right to request deletion of your personal data, subject to
            legal obligations
          </li>
          <li>The right to withdraw consent for communications at any time</li>
          <li>
            The right to lodge a complaint with a relevant data protection
            authority
          </li>
        </ul>
        <p>
          To exercise any of these rights, please contact us using the details
          below.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">8</span> Third-Party Links
        </h3>
        <p>
          Our website may contain links to third-party websites, including
          LinkedIn, YouTube, and other platforms. We are not responsible for the
          privacy practices or content of these external sites. We encourage you
          to review the privacy policies of any third-party sites you visit.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">9</span> Children&apos;s Privacy
        </h3>
        <p>
          Our website and services are not directed to individuals under the age
          of 18. We do not knowingly collect personal information from minors. If
          you believe we have inadvertently collected information from a minor,
          please contact us immediately and we will take steps to delete such
          information.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">10</span> Changes to This Policy
        </h3>
        <p>
          We reserve the right to update this Privacy Policy at any time to
          reflect changes in our practices or applicable law. When we make
          changes, we will update the &quot;Last Updated&quot; date at the top
          of this page. We encourage you to review this policy periodically.
        </p>
      </div>
    </LegalPageLayout>
  );
}
