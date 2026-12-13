import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout from "../components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms and Conditions | Bharat CFD Solutions",
  description:
    "Read the Terms and Conditions governing use of the Bharat CFD Solutions website, simulation deliverables, intellectual property, and service terms.",
  alternates: {
    canonical: "/term-condition",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "BHARAT CFD Solutions",
    title: "Terms and Conditions | Bharat CFD Solutions",
    description:
      "Terms and Conditions governing the Bharat CFD Solutions website and CFD engineering simulation engagements.",
    url: "/term-condition",
    images: ["/images/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions | Bharat CFD Solutions",
    description:
      "Terms and Conditions for Bharat CFD Solutions website and CFD engineering consultancy services.",
    images: ["/images/logo.png"],
  },
};

export default function TermsConditionPage() {
  return (
    <LegalPageLayout
      titleMain="Terms &"
      titleHighlight="Conditions"
      subtitle="Please read these terms carefully before using our website or engaging BHARAT CFD Solutions for engineering simulation and CFD analysis services."
      breadcrumbCurrent="Terms & Conditions"
      canonicalPath="/term-condition"
      lastUpdated="December 2026"
      contactBoxTitle="Questions About Our Terms or Indian Compliance?"
    >
      <div className="policy-section">
        <h2>Agreement to Terms</h2>
        <p>
          These Terms and Conditions (&quot;Terms&quot;) govern your use of the
          BHARAT CFD Solutions website and the professional engineering
          simulation services we provide. By accessing our website or engaging
          our services, you confirm that you have read, understood, and agree to
          be bound by these Terms.
        </p>
        <p>
          If you do not agree to these Terms, please do not use our website or
          engage our services. BHARAT CFD Solutions reserves the right to modify
          these Terms at any time, and it is your responsibility to review them
          periodically.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">1</span> Services Provided
        </h3>
        <p>
          BHARAT CFD Solutions provides professional engineering services
          including, but not limited to:
        </p>
        <ul>
          <li>Computational Fluid Dynamics (CFD) simulation and analysis</li>
          <li>
            Fire Dynamics Simulator (FDS) based fire and smoke modelling
          </li>
          <li>HVAC design review and ventilation simulation</li>
          <li>Performance-based fire engineering assessments</li>
          <li>Thermal analysis and heat transfer simulation</li>
          <li>Structural and Finite Element Analysis (FEA)</li>
        </ul>
        <p>
          All services are provided on the basis of a formal engagement, scope
          of work, and agreed deliverables as outlined in our project proposal
          or service agreement.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">2</span> Use of Website
        </h3>
        <p>
          You agree to use our website only for lawful purposes and in a manner
          that does not infringe the rights of others. You must not:
        </p>
        <ul>
          <li>
            Use the website in any way that violates applicable laws or
            regulations
          </li>
          <li>Transmit unsolicited commercial communications (spam)</li>
          <li>
            Attempt to gain unauthorised access to any part of our website or
            systems, or probe, scan, or disrupt infrastructure in violation of
            the Information Technology Act, 2000 (Sections 43 &amp; 66)
          </li>
          <li>
            Reproduce, duplicate, copy, or resell any part of our website
            content without prior written permission
          </li>
          <li>
            Upload or transmit any malicious code, viruses, or harmful material
          </li>
        </ul>
        <p>
          All personal data collected through this website is governed by our{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-[#924B27] underline underline-offset-2"
          >
            DPDP Act 2023 Privacy Policy
          </Link>
          .
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">3</span> Intellectual Property
        </h3>
        <p>
          All content on this website — including text, graphics, logos, images,
          simulation outputs, case study materials, and technical documentation
          — is the intellectual property of BHARAT CFD Solutions and is
          protected by applicable intellectual property laws.
        </p>
        <p>
          Simulation deliverables, reports, and technical outputs produced as
          part of an engagement remain the intellectual property of BHARAT CFD
          Solutions until full payment has been received, at which point
          ownership transfers to the client as specified in the project
          agreement.
        </p>
        <div className="info-box">
          <p>
            You may not reproduce, redistribute, or commercialise any content
            from this website or project deliverables without prior written
            consent from BHARAT CFD Solutions.
          </p>
        </div>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">4</span> Client Responsibilities
        </h3>
        <p>
          To enable us to deliver accurate and reliable engineering services,
          clients agree to:
        </p>
        <ul>
          <li>
            Provide complete, accurate, and timely information and design data
            required for simulation
          </li>
          <li>
            Review and approve project briefs and scope of work before
            commencement
          </li>
          <li>
            Provide feedback and approvals within agreed review periods to avoid
            project delays
          </li>
          <li>
            Ensure that all information shared with us does not infringe
            third-party rights
          </li>
          <li>
            Notify us promptly of any changes to project parameters or
            requirements
          </li>
        </ul>
        <p>
          BHARAT CFD Solutions accepts no liability for errors, omissions, or
          inadequate results arising from incomplete or inaccurate information
          provided by the client.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">5</span> Payment Terms
        </h3>
        <p>
          Payment terms for all project engagements are as specified in the
          project proposal or service agreement. Unless otherwise agreed in
          writing:
        </p>
        <ul>
          <li>
            A project advance payment is required before commencement of work
          </li>
          <li>
            Milestone-based payments apply to larger or phased projects as
            defined in the proposal
          </li>
          <li>
            Final deliverables will be released upon receipt of full and
            confirmed payment
          </li>
          <li>
            Late payments may attract interest charges as specified in the
            project agreement
          </li>
        </ul>
        <p>
          All fees are quoted exclusive of applicable taxes unless explicitly
          stated otherwise. GST and other statutory charges will be levied as
          applicable under Indian law.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">6</span> Confidentiality
        </h3>
        <p>
          Both parties agree to maintain strict confidentiality regarding all
          project-specific information, technical data, design details, and
          business information exchanged during the course of an engagement.
        </p>
        <p>
          BHARAT CFD Solutions will not disclose client-specific project
          details, technical data, or proprietary information to any third party
          without explicit written consent, except as required by law.
          Anonymised or generalised case study summaries may be used for
          portfolio purposes unless the client explicitly requests otherwise.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">7</span> Limitation of Liability
        </h3>
        <p>
          BHARAT CFD Solutions provides engineering simulation services for
          informational and design-support purposes. Our simulation outputs are
          based on the information provided by the client and the physical
          models applied in the simulation software.
        </p>
        <p>
          To the maximum extent permitted by applicable law, BHARAT CFD
          Solutions shall not be liable for:
        </p>
        <ul>
          <li>
            Any indirect, incidental, consequential, or punitive damages arising
            from the use of our services
          </li>
          <li>
            Decisions made by the client or third parties based on simulation
            outputs
          </li>
          <li>
            Any loss arising from inaccurate, incomplete, or misleading input
            data provided by the client
          </li>
          <li>Delays caused by factors outside our reasonable control</li>
        </ul>
        <p>
          Our total liability in connection with any project shall not exceed
          the total fees paid by the client for that specific project.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">8</span> Cancellation &amp; Refunds
        </h3>
        <p>
          Project cancellations must be notified in writing. The following
          cancellation terms apply unless otherwise specified in the project
          agreement:
        </p>
        <ul>
          <li>
            Cancellation before project commencement — advance payment is
            non-refundable
          </li>
          <li>
            Cancellation after commencement — payment is due for all work
            completed to the date of cancellation
          </li>
          <li>
            Completed milestone deliverables are non-refundable upon client
            acceptance
          </li>
        </ul>
        <p>
          Requests for revisions within the agreed scope are included at no
          additional charge. Work beyond the agreed scope will be quoted
          separately.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">9</span> Disclaimer of Warranties
        </h3>
        <p>
          Our website and services are provided on an &quot;as is&quot; basis
          without warranties of any kind, either express or implied. BHARAT CFD
          Solutions does not warrant that the website will be available at all
          times, error-free, or free from viruses or other harmful components.
        </p>
        <p>
          Simulation outputs represent engineering analyses based on defined
          models, boundary conditions, and reference frameworks (such as NBC 2016
          Part 4, NFPA, and ASHRAE). Final statutory clearances, Fire NOCs, and
          building permissions remain subject to inspection and approval by the
          competent Indian Authority Having Jurisdiction (such as municipal
          corporations or Chief Fire Officers).
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">10</span> Governing Law &amp; Jurisdiction
        </h3>
        <p>
          These Terms and Conditions shall be governed by and construed in
          accordance with the laws of India—including the{" "}
          <strong>Indian Contract Act, 1872</strong>, the{" "}
          <strong>Information Technology Act, 2000</strong>, the{" "}
          <strong>Digital Personal Data Protection Act, 2023</strong>, and
          applicable Indian tax laws. Any disputes arising from these Terms or
          your use of our services shall be subject to the exclusive jurisdiction
          of the courts located in Bengaluru, Karnataka, India.
        </p>
        <p>
          We encourage clients to contact us directly to resolve any concerns
          before initiating formal proceedings. We are committed to resolving
          disputes amicably and professionally.
        </p>
      </div>

      <div className="policy-section">
        <h3 className="numbered">
          <span className="sec-num">11</span> Changes to These Terms
        </h3>
        <p>
          BHARAT CFD Solutions reserves the right to update or revise these
          Terms and Conditions at any time without prior notice. Changes will be
          effective immediately upon posting to this page. Your continued use of
          our website or services after any changes constitutes your acceptance
          of the revised Terms.
        </p>
      </div>
    </LegalPageLayout>
  );
}
