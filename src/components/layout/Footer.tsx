import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "../../config/site";

export default function Footer() {
    const socialLinks = [
        { label: "GitHub", href: siteConfig.socialLinks.github },
        { label: "Instagram", href: siteConfig.socialLinks.instagram },
        { label: "LinkedIn", href: siteConfig.socialLinks.linkedin },
    ].filter((item) => item.href);

    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-inner">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo" aria-label="Aidan Builds home">
                            <img src="/images/AV-cropped.png" alt="" />
                        </Link>

                        <p>{siteConfig.description}</p>

                        <span className="footer-caption">
                            Independent digital development studio
                        </span>
                    </div>

                    <div className="footer-contact">
                        <span className="footer-heading">
                            Have a project in mind?
                        </span>

                        <a
                            className="footer-email"
                            href={`mailto:${siteConfig.contact.email}`}
                        >
                            {siteConfig.contact.email}
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </a>

                        {socialLinks.length > 0 && (
                            <div className="footer-socials">
                                {socialLinks.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {item.label}<span className="sr-only"> (opens in a new tab)</span>
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} {siteConfig.name}.
                        All rights reserved.
                    </p>
                    <div className="footer-legal-links" style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", alignItems: "center" }}>
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/accessibility">Accessibility</Link>
                        <span>{siteConfig.contact.location}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
