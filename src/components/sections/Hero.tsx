import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "../../config/site";
import Container from "../ui/Container";

export default function Hero() {
  return (
    <section className="hero">
      <Container>
        <div className="hero-content">
          <span className="eyebrow">{siteConfig.tagline}</span>

          <h1>
            Build something
            <br />
            worth remembering.
          </h1>

          <p>
            {siteConfig.description}
            {" "}Discover how we can help bring your ideas to life.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="button button-primary">
              Get in touch <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="button button-secondary">
              Learn more
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}