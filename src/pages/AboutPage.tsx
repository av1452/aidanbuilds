import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

export default function AboutPage() {
    return (
        <>
            <section className="page-hero">
                <Container>
                    <SectionHeading
                        eyebrow="About Me"
                        title="The person behind the projects."
                        description="I'm Aidan, a software developer and technology enthusiast who enjoys turning ideas into practical, thoughtfully designed digital experiences."
                    />
                </Container>
            </section>

            <section className="section">
                <Container>
                    <div className="page-content">
                        <h2>My Background</h2>
                        <p>
                            I earned my bachelor's degree in Computer Science
                            from Valparaiso University, where I developed a
                            foundation in software development, programming,
                            and problem-solving. My interest in technology
                            extends beyond writing code to understanding how
                            systems, devices, and applications work together.
                        </p>

                        <h2>My Experience</h2>
                        <p>
                            My experience includes developing custom software,
                            supporting technology in an educational
                            environment, and working with hardware and
                            integrated systems. I've built applications,
                            helped troubleshoot technical issues, and worked
                            on solutions designed to make everyday processes
                            more efficient.
                        </p>

                        <h2>My Approach</h2>
                        <p>
                            I believe technology should make things easier,
                            not more complicated. I approach each project
                            with an emphasis on understanding the problem,
                            considering the people who will use the solution,
                            and creating something that is functional,
                            intuitive, and purposeful.
                        </p>

                        <p>
                            Whether it's a website, an application, or a
                            custom software solution, I enjoy taking an idea
                            from its initial concept through development.
                        </p>

                        <Link to="/contact" className="button button-primary">
                            Let's work together <ArrowRight size={18} />
                        </Link>
                    </div>
                </Container>
            </section>
        </>
    );
}
