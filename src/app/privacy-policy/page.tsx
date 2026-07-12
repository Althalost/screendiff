import type { Metadata } from "next";
import LegalLayout from "@/components/legal/LegalLayout";
import LegalSection from "@/components/legal/LegalSection";

export const metadata: Metadata = {
  title: "Privacy Policy | ScreenDiff Compare",
  description:
    "How ScreenDiff Compare collects, uses, and protects your data, including information about cookies and advertising.",
};

const SITE_NAME = "ScreenDiff Compare";
const CONTACT_EMAIL = "contact@althalosttools.example"; // TODO: reemplazar por el email real

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="July 11, 2026">
      <p>
        This Privacy Policy explains how {SITE_NAME} ("we", "us", or "our")
        collects, uses, and protects information when you use this website. We
        built this tool to be lightweight and free, and we try to collect as
        little personal data as possible to make that happen.
      </p>

      <LegalSection title="Information we collect">
        <p>
          {SITE_NAME} does not require an account or login. The comparisons you
          configure (device diagonals, aspect ratios, corner styles) are kept
          only in your browser session and are not sent to or stored on our
          servers.
        </p>
        <p>
          We may automatically collect limited technical information, such as:
        </p>
        <ul className="list-disc list-inside flex flex-col gap-1 mt-1">
          <li>Browser type and version</li>
          <li>Device type and screen size</li>
          <li>Pages visited and time spent on the site</li>
          <li>Approximate location (country/city level, derived from IP)</li>
        </ul>
      </LegalSection>

      <LegalSection title="Cookies and similar technologies">
        <p>
          We use cookies and similar technologies for basic site functionality
          and, where enabled, for analytics and advertising. Cookies are small
          text files stored on your device that help us understand how the site
          is used and, where applicable, to serve relevant ads.
        </p>
        <p>
          You can control or disable cookies through your browser settings.
          Disabling cookies may affect some site functionality.
        </p>
      </LegalSection>

      <LegalSection title="Advertising (Google AdSense)">
        <p>
          {SITE_NAME} may display advertisements served by Google AdSense.
          Google, as a third-party vendor, uses cookies to serve ads based on a
          user's prior visits to this and other websites. Google's use of
          advertising cookies enables it and its partners to serve ads based on
          your visit to this site and/or other sites on the Internet.
        </p>
        <p>
          You may opt out of personalized advertising by visiting{" "}
          <a
            href="https://adssettings.google.com"
            className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google's Ads Settings
          </a>
          . Alternatively, you can opt out of a third-party vendor's use of
          cookies for personalized advertising by visiting{" "}
          <a
            href="https://www.aboutads.info"
            className="text-purple-400 hover:text-purple-300 underline underline-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            www.aboutads.info
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="How we use information">
        <p>We use the limited information described above to:</p>
        <ul className="list-disc list-inside flex flex-col gap-1 mt-1">
          <li>Operate and maintain the website</li>
          <li>Understand aggregate usage patterns to improve the tool</li>
          <li>Serve advertising, where enabled</li>
          <li>Detect and prevent abuse or technical issues</li>
        </ul>
        <p>We do not sell personal information to third parties.</p>
      </LegalSection>

      <LegalSection title="Your rights (GDPR — European Economic Area)">
        <p>
          If you are located in the European Economic Area, you have the right
          to access, correct, delete, or restrict the processing of your
          personal data, and the right to data portability, under the General
          Data Protection Regulation (GDPR).
        </p>
      </LegalSection>

      <LegalSection title="Your rights (LGPD — Brazil)">
        <p>
          If you are located in Brazil, you have rights under the Lei Geral de
          Proteção de Dados (LGPD, Law No. 13,709/2018), including the right to
          confirm the existence of processing, access your data, correct
          incomplete or outdated data, request anonymization, blocking, or
          deletion of unnecessary data, and revoke consent at any time.
        </p>
      </LegalSection>

      <LegalSection title="Children's privacy">
        <p>
          {SITE_NAME} is not directed at children under 13 (or the minimum age
          required in your jurisdiction), and we do not knowingly collect
          personal information from children.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          We may update this Privacy Policy from time to time. Changes will be
          posted on this page with an updated "Last updated" date.
        </p>
      </LegalSection>

      <LegalSection title="Contact us">
        <p>
          If you have questions about this Privacy Policy, contact us at{" "}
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
