import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { siteConfig } from "../config/site";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title="We'd love to hear from you."
            description="Have a question or want to learn more? Get in touch."
          />
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="contact-page-grid">
            <div>
              <h2>Let's talk.</h2>

              <p>
                Reach out using any of the contact details below.
                We'll be happy to hear from you.
              </p>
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
    </>
  );
}