import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function About() {
  return (
    <section className="section about-section">
      <Container>
        <div className="about-grid">
          <div className="about-content">
            <SectionHeading
              eyebrow="Who We Are"
              title="Built around what matters most."
              description="Every great business has a story. We're here to help you tell yours with clarity, purpose, and a thoughtful approach."
            />

            <p>
              We believe good work starts with understanding your goals.
              That's why we focus on practical solutions, meaningful
              relationships, and results that make a difference.
            </p>

            <Link to="/about" className="text-link">
              More about us <ArrowRight size={18} />
            </Link>
          </div>

          <div className="about-image">
            <div className="image-placeholder">
              <span>Your Image Here</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}