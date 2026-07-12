import type { Metadata } from "next";
import LegalLayout from "@/components/legal/LegalLayout";
import LegalSection from "@/components/legal/LegalSection";

export const metadata: Metadata = {
  title: "Terms of Service | ScreenDiff Compare",
  description:
    "The terms and conditions governing your use of ScreenDiff Compare.",
};

const SITE_NAME = "ScreenDiff Compare";
const CONTACT_EMAIL = "contact@althalosttools.example"; // TODO: reemplazar por el email real

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="July 11, 2026">
      <p>
        These Terms of Service ("Terms") govern your use of {SITE_NAME} (the
        "Service"), operated by Althalost Tools. By using the Service, you agree
        to these Terms. If you do not agree, please do not use the Service.
      </p>

      <LegalSection title="Description of the service">
        <p>
          {SITE_NAME} is a free, browser-based tool that lets users visually
          compare the physical dimensions of screens (monitors, phones, tablets,
          etc.) based on diagonal size and aspect ratio. The Service is provided
          for informational and illustrative purposes only.
        </p>
      </LegalSection>

      <LegalSection title="Accuracy of information">
        <p>
          Dimensions shown by {SITE_NAME} are calculated from the diagonal and
          aspect ratio values you enter, using standard geometric formulas.
          While we aim for mathematical accuracy, real-world device dimensions
          can vary due to bezels, curved edges, manufacturing tolerances, and
          rounding. Always verify exact measurements with the manufacturer
          before making a purchase decision.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc list-inside flex flex-col gap-1 mt-1">
          <li>
            Use the Service in any way that violates applicable local, national,
            or international law
          </li>
          <li>
            Attempt to interfere with, disrupt, or gain unauthorized access to
            the Service or its underlying infrastructure
          </li>
          <li>
            Use automated tools to scrape or overload the Service in a way that
            degrades performance for other users
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Advertising">
        <p>
          The Service may display advertisements, including ads served through
          Google AdSense, to support the free operation of the tool. See our{" "}
          <a
            href="/privacy-policy"
            className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
          >
            Privacy Policy
          </a>{" "}
          for details on how advertising cookies are used.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual property">
        <p>
          The Service's design, code, and branding are the property of Althalost
          Tools unless otherwise noted. Device names and trademarks referenced
          in comparison presets (e.g. iPhone, Galaxy, MacBook) belong to their
          respective owners and are used for identification purposes only. No
          affiliation with or endorsement by those companies is implied.
        </p>
      </LegalSection>

      <LegalSection title="Disclaimer of warranties">
        <p>
          The Service is provided "as is" and "as available," without warranties
          of any kind, express or implied, including but not limited to
          warranties of merchantability, fitness for a particular purpose, or
          non-infringement. We do not warrant that the Service will be
          uninterrupted, error-free, or that calculations will be free of
          inaccuracies.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of liability">
        <p>
          To the fullest extent permitted by law, Althalost Tools shall not be
          liable for any indirect, incidental, special, consequential, or
          punitive damages, or any loss of profits or revenues, arising from
          your use of, or inability to use, the Service — including decisions
          made based on dimensions or comparisons shown.
        </p>
      </LegalSection>

      <LegalSection title="Changes to the service and terms">
        <p>
          We may modify or discontinue the Service, in whole or in part, at any
          time without notice. We may also update these Terms periodically;
          continued use of the Service after changes take effect constitutes
          acceptance of the revised Terms.
        </p>
      </LegalSection>

      <LegalSection title="Governing law">
        <p>
          These Terms are governed by the laws applicable in the jurisdiction
          where Althalost Tools operates, without regard to conflict-of-law
          principles, except where local consumer protection law requires
          otherwise.
        </p>
      </LegalSection>

      <LegalSection title="Contact us">
        <p>
          Questions about these Terms can be sent to{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
