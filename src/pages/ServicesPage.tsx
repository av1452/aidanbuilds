import {
  ArrowRight,
  Code,
  Lightbulb,
  Settings,
} from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

const services = [
  {
    icon: Code,
    title: "Service One",
    description:
      "Describe your first service, what it includes, and how it benefits your customers.",
  },
  {
    icon: Lightbulb,
    title: "Service Two",
    description:
      "Explain another service or specialty your business offers.",
  },
  {
    icon: Settings,
    title: "Service Three",
    description:
      "Highlight another solution that helps customers achieve their goals.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <Container>
          <SectionHeading
            eyebrow="Our Services"
            title="What we can do for you."
            description="Explore our services and discover how we can help."
          />
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <Link to="/contact" className="text-link">
                    Ask about this service <ArrowRight size={18} />
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}