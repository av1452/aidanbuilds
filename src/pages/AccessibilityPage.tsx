import SectionHeading from "../components/ui/SectionHeading";
import { siteConfig } from "../config/site";

export default function AccessibilityPage() {
    return (
        <section className="page-section">
            <div className="container">
                <SectionHeading
                    as="h1"
                    eyebrow="Accessibility"
                    title="Accessibility Statement"
                    description="My commitment to keeping this portfolio usable for everyone."
                />

                <div className="legal-content">
                    <p>
                        <strong>Last Updated:</strong> December 2026
                    </p>

                    <h2>Conformance Target</h2>
                    <p>
                        I aim to conform to the Web Content Accessibility Guidelines (WCAG)
                        2.1 Level AA. Accessibility is an ongoing effort, and I periodically
                        review this site to identify and fix barriers.
                    </p>

                    <h2>Accessibility Measures</h2>
                    <ul>
                        <li>Semantic HTML structure with logical heading hierarchy across pages.</li>
                        <li>A keyboard-accessible skip-to-main-content link and visible focus indicators.</li>
                        <li>Color contrast tuned to meet WCAG 2.1 AA thresholds (at least 4.5:1 for normal text).</li>
                        <li>Alternative text on meaningful images and hidden decorative icons for screen readers.</li>
                        <li>Explicit form labels, accessible status announcements, and screen-reader indicators for links that open in a new tab.</li>
                    </ul>

                    <h2>Feedback &amp; Contact</h2>
                    <p>
                        If you run into any accessibility barriers on this site or need
                        information in an alternative format, please let me know so I can fix
                        it:
                    </p>
                    <p>
                        Email:{" "}
                        <a href={`mailto:${siteConfig.contact.email}`}>
                            {siteConfig.contact.email}
                        </a>
                    </p>
                    <p>I aim to respond to accessibility feedback within 3 business days.</p>
                </div>
            </div>
        </section>
    );
}
