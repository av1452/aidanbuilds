import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import { siteConfig } from "../../config/site";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function Contact() {
    return (
        <section className="section contact-section">
            <Container>
                <div className="contact-grid">
                    <div>
                        <SectionHeading
                            eyebrow="Get in Touch"
                            title="Have a project in mind?"
                            description="Have an idea, a project you'd like to discuss, or a technical challenge you're looking to solve? I'd love to hear about it."
                        />

                        <Link to="/contact" className="button button-primary">
                            Let's talk <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="contact-details">
                        {siteConfig.contact.email && (
                            <div className="contact-detail">
                                <Mail size={22} />
                                <div>
                                    <strong>Email</strong>
                                    <a href={`mailto:${siteConfig.contact.email}`}>
                                        {siteConfig.contact.email}
                                    </a>
                                </div>
                            </div>
                        )}

                        {siteConfig.contact.phone && (
                            <div className="contact-detail">
                                <Phone size={22} />
                                <div>
                                    <strong>Phone</strong>
                                    <a href={`tel:${siteConfig.contact.phone}`}>
                                        {siteConfig.contact.phone}
                                    </a>
                                </div>
                            </div>
                        )}

                        {siteConfig.contact.location && (
                            <div className="contact-detail">
                                <MapPin size={22} />
                                <div>
                                    <strong>Location</strong>
                                    <span>{siteConfig.contact.location}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </Container>
        </section>
    );
}
