// PrivacyPolicy.jsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-10 mt-20 text-white">
        <h1 className="text-4xl text-black font-bold mb-6">Privacy Policy</h1>
        <p className="mb-6 text-black">
          We value your privacy. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you visit our platform. By using our services, you agree to the collection and use of information in accordance with this policy.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-2 text-black">1. Information We Collect</h2>
        <p className="mb-4 text-black">
          We collect personal information that you voluntarily provide to us when registering, filling out forms, or using our services. This may include your name, email address, phone number, job title, company name, resume data, and other identifiers. Additionally, we automatically collect usage information such as your browser type, IP address, time spent on pages, and device information.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-2 text-black">2. How We Use Your Information</h2>
        <p className="mb-4 text-black">
          The information we collect is used to:
        </p>
        <ul className="list-disc list-inside text-black mb-4 ml-4 space-y-1">
          <li>Provide, operate, and maintain our platform</li>
          <li>Improve, personalize, and expand our services</li>
          <li>Understand and analyze how users interact with our platform</li>
          <li>Communicate with you, including customer support and promotional content</li>
          <li>Process transactions and manage accounts</li>
          <li>Ensure platform security and fraud prevention</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-2 text-black">3. Sharing of Information</h2>
        <p className="mb-4 text-black">
          We do not sell your personal information. However, we may share your data with trusted service providers who assist us in operating our website, conducting our business, or servicing you—provided they agree to keep this information confidential. We may also share information to comply with legal obligations, protect rights, or enforce our policies.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-2 text-black">4. Cookies and Tracking Technologies</h2>
        <p className="mb-4 text-black">
          Our platform uses cookies and similar technologies to enhance user experience, track visitor behavior, and store certain user preferences. You can disable cookies through your browser settings, but this may affect the functionality of certain features.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-2 text-black">5. Data Retention</h2>
        <p className="mb-4 text-black">
          We retain your personal data only as long as necessary for the purposes set out in this policy, unless a longer retention period is required or permitted by law. When your data is no longer needed, we securely delete or anonymize it.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-2 text-black">6. Your Data Protection Rights</h2>
        <p className="mb-4 text-black">
          Depending on your location, you may have the right to access, correct, update, or request deletion of your personal information. You can also object to our processing of your data or request data portability. To exercise these rights, please contact us via our support page.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-2 text-black">7. Security of Your Information</h2>
        <p className="mb-4 text-black">
          We implement appropriate technical and organizational measures to protect your personal data. However, please note that no system is 100% secure, and we cannot guarantee absolute security of your information.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-2 text-black">8. Changes to This Policy</h2>
        <p className="mb-4 text-black">
          We reserve the right to update or change this privacy policy at any time. Changes will be posted on this page with a revised "Last Updated" date. Continued use of our services after changes are made signifies your acceptance of the revised policy.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-2 text-black">9. Contact Us</h2>
        <p className="text-black">
          If you have questions or concerns about this Privacy Policy, you may contact us at: <br />
          <a href="mailto:sales@prompthire.ai" className="text-blue-400 hover:underline">
  sales@prompthire.ai
</a>

        </p>
      </div>

      <Footer />
    </>
  );
}
