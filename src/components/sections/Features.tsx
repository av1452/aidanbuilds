import {
  CheckCircle,
  Heart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "Reliable",
    description:
      "Dependable solutions designed with quality and consistency in mind.",
  },
  {
    icon: Heart,
    title: "Customer Focused",
    description:
      "An approach built around understanding and meeting customer needs.",
  },
  {
    icon: Sparkles,
    title: "Thoughtful Design",
    description:
      "Carefully considered details that make every experience better.",
  },
  {
    icon: CheckCircle,
    title: "Results Driven",
    description:
      "Practical solutions focused on delivering meaningful results.",
  },
];

export default function Features() {
  return (
    <section className="section features-section">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A better experience from start to finish."
          description="The principles behind everything we do."
        />

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-item" key={feature.title}>
                <div className="feature-icon">
                  <Icon size={26} />
                </div>

                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}