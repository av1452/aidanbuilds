import { ArrowRight, Code, Lightbulb, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const services = [
  {
    icon: Code,
    title: "Service One",
    description:
      "Describe your first main service and how it helps your customers.",
  },
  {
    icon: Lightbulb,
    title: "Service Two",
    description:
      "Explain another way your business provides value to its customers.",
  },
  {
    icon: Settings,
    title: "Service Three",
    description:
      "Highlight an additional service, specialty, or area of expertise.",
  },
];

export default function Services() {
  return (
    <section className="section services-section">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="How we can help"
          description="Explore the services and solutions we offer."
        />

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

                <Link to="/services" className="text-link">
                  Learn more <ArrowRight size={18} />
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}