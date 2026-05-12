import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main className="relative pt-32 pb-20 min-h-screen">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary mb-4 font-semibold">
              Legal Information
            </div>
            <h1 className="text-4xl md:text-5xl h-display mb-6">Privacy Policy</h1>
            <p className="text-ink-dim text-lg">Last updated: May 4, 2026</p>
          </div>

          <div className="glass-strong rounded-3xl p-8 md:p-12 space-y-10 text-ink-dim">
            <section>
              <h2 className="text-2xl font-semibold text-ink mb-4">1. Introduction</h2>
              <p className="leading-relaxed">
                Welcome to DebtCares ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice or our practices with regard to your personal information, please contact us at <a href="mailto:hello@debtcares.com" className="text-primary hover:underline">hello@debtcares.com</a>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ink mb-4">2. Information We Collect</h2>
              <p className="leading-relaxed mb-4">
                We collect personal information that you voluntarily provide to us when you register on the Services, express an interest in obtaining information about us or our products and Services, when you participate in activities on the Services, or otherwise when you contact us.
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                <li><strong>Personal Data:</strong> Names, phone numbers, email addresses, mailing addresses, and contact preferences.</li>
                <li><strong>Financial Data:</strong> Debt amounts, creditor names, income levels, and other financial history necessary to provide debt relief demo and services.</li>
                <li><strong>Automatically Collected Data:</strong> IP address, browser characteristics, operating system, and device information collected through cookies and similar technologies.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ink mb-4">3. How We Use Your Information</h2>
              <p className="leading-relaxed mb-4">
                We use personal information collected via our Services for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                <li>To facilitate account creation and logon process.</li>
                <li>To provide our core debt relief, settlement, and negotiation services.</li>
                <li>To send administrative information to you regarding policy changes or service updates.</li>
                <li>To fulfill and manage your service requests, payments, and negotiations.</li>
                <li>To send you marketing and promotional communications (you can opt-out at any time).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ink mb-4">4. Sharing Your Information</h2>
              <p className="leading-relaxed">
                We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. This may include sharing necessary information with our network of certified specialists, partner law firms, and directly with your creditors as authorized by you to negotiate settlements. We do not sell your personal information to third-party data brokers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ink mb-4">5. Security of Your Information</h2>
              <p className="leading-relaxed">
                We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. These include bank-level encryption, secure servers, and strict access controls. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ink mb-4">6. Your Privacy Rights</h2>
              <p className="leading-relaxed">
                Depending on your location (such as California under the CCPA), you may have certain rights regarding your personal information, including the right to request access to, correct, or delete your personal data. To exercise these rights, please contact our Data Protection Officer using the contact details provided below.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ink mb-4">7. Contact Us</h2>
              <p className="leading-relaxed">
                If you have questions or comments about this notice, you may email us at <a href="mailto:privacy@debtcares.com" className="text-primary hover:underline">privacy@debtcares.com</a> or by post to:
              </p>
              <address className="not-italic mt-4 pl-4 border-l-2 border-primary/20 text-ink-dim">
                <strong>DebtCares, Inc.</strong><br />
                123 Financial Way, Suite 400<br />
                New York, NY 10004<br />
                United States
              </address>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
