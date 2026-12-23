import SectionHeading from "../components/ui/SectionHeading";
import { siteConfig } from "../config/site";

export default function PrivacyPage() {
    return (
        <section className="page-section">
            <div className="container">
                <SectionHeading
                    as="h1"
                    eyebrow="Legal"
                    title="Privacy Policy"
                    description="How I collect, use, and protect information submitted through this website."
                />

                <div className="legal-content">
                    <p>
                        <strong>Effective Date:</strong> December 2026
                    </p>

                    <h2>1. Information I Collect</h2>
                    <p>
                        I only collect personal information that you voluntarily provide through
                        the contact form on this site, such as your name, email address,
                        project type, and message. I do not require accounts, process payments
                        on this site, or sell personal data.
                    </p>

                    <h2>2. How Your Information Is Used</h2>
                    <p>
                        Information submitted through the contact form is used solely to
                        respond to your inquiry and discuss potential projects. Form
                        submissions are processed by Web3Forms, a third-party form delivery
                        service, and forwarded to my email inbox.
                    </p>

                    <h2>3. Cookies &amp; Analytics</h2>
                    <p>
                        This site does not use advertising cookies, cross-site trackers, or
                        third-party marketing pixels. My hosting provider may collect standard,
                        non-identifying server logs (such as browser type, referring page, and
                        timestamp) for security and performance monitoring.
                    </p>

                    <h2>4. Third-Party Links</h2>
                    <p>
                        This site links to external platforms such as GitHub, Instagram, and
                        LinkedIn. I am not responsible for the privacy practices or content of
                        those external sites.
                    </p>

                    <h2>5. Your Rights &amp; Data Deletion</h2>
                    <p>
                        You may request to view, update, or delete any personal information
                        you have sent me at any time by emailing{" "}
                        <a href={`mailto:${siteConfig.contact.email}`}>
                            {siteConfig.contact.email}
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
}
