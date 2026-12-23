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
                            eyebrow="About Me"
                            title="Hi, I'm Aidan."
                            description="I'm a software developer and technology enthusiast with a passion for turning ideas into practical, thoughtfully designed digital experiences."
                        />

                        <p>
                            With a bachelor's degree in Computer Science and
                            experience spanning software development, IT
                            support, and hardware integration, I enjoy taking
                            ideas from concept to completion.
                        </p>

                        <p>
                            I believe technology should make things easier, not
                            more complicated. My approach combines
                            functionality, thoughtful design, and practical
                            problem-solving to create solutions that serve a
                            real purpose.
                        </p>

                        <Link to="/about" className="text-link">
                            More about me <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="about-image">
                        <img
                            src="/images/aidan.jpeg"
                            alt="Portrait of Aidan Vazquez"
                            className="about-photo"
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}
