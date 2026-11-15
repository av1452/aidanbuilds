import { Link } from "react-router-dom";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <Container>
          <SectionHeading
            eyebrow="About Us"
            title="Get to know us."
            description="Learn more about who we are, what we believe, and how we work."
          />
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="page-content">
            <h2>Our Story</h2>

            <p>
              Every business has a story worth telling. This is where you
              can introduce your organization, explain how it started,
              and share what makes it different.
            </p>

            <h2>Our Mission</h2>

            <p>
              Describe your mission, values, and the goals that guide
              your work. Help visitors understand what they can expect
              when working with you.
            </p>

            <Link to="/contact" className="button button-primary">
              Get in Touch
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}