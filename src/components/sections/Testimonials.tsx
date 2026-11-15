import { Quote, Star } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const testimonials = [
  {
    quote:
      "The experience was excellent from beginning to end. Everything was handled with care and attention to detail.",
    name: "Customer Name",
    role: "Customer",
  },
  {
    quote:
      "Professional, knowledgeable, and easy to work with. I would absolutely recommend their services.",
    name: "Customer Name",
    role: "Customer",
  },
  {
    quote:
      "They took the time to understand what we needed and delivered exactly what we were looking for.",
    name: "Customer Name",
    role: "Customer",
  },
];

export default function Testimonials() {
  return (
    <section className="section testimonials-section">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What people are saying."
          description="Hear from the people who have worked with us."
        />

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <article className="testimonial-card" key={index}>
              <Quote size={28} className="testimonial-quote-icon" />

              <div className="testimonial-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star key={star} size={16} fill="currentColor" />
                ))}
              </div>

              <blockquote>
                "{testimonial.quote}"
              </blockquote>

              <div className="testimonial-author">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}