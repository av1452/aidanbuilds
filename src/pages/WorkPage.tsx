import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

const projects = [
    {
        name: "Harrison Smith Productions",
        category: "Client Project",
        status: "In Development",
        description:
            "A portfolio website showcasing Harrison's photography, videography, and aerial work, while highlighting the creative, marketing, and production services he offers.",
        technologies: ["React", "TypeScript", "CSS"],
    },
    {
        name: "CampusNet",
        category: "Personal Project",
        status: "Active Development",
        description:
            "A gamified IT training platform that helps users develop practical technical skills through realistic help desk simulations, interactive networking labs, structured training modules, and interview preparation. All exercises take place in a safe sandbox environment.",
        technologies: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "React Router",
        ],
        link: "https://github.com/av1452/campusnet",
        linkLabel: "View on GitHub",
    },
];

export default function WorkPage() {
    return (
        <>
            <section className="page-hero">
                <Container>
                    <SectionHeading
                        eyebrow="Selected Work"
                        title="Ideas brought to life."
                        description="A collection of client work and personal projects that reflect my approach to building useful, thoughtfully designed digital experiences."
                    />
                </Container>
            </section>

            <section className="section">
                <Container>
                    <div className="work-grid">
                        {projects.map((project) => (
                            <article className="work-card" key={project.name}>
                                <div className="work-card-heading">
                                    <span className="eyebrow">
                                        {project.category}
                                    </span>

                                    <span className="project-status">
                                        {project.status}
                                    </span>
                                </div>

                                <h2>{project.name}</h2>

                                <p>{project.description}</p>

                                <div className="project-technologies">
                                    {project.technologies.map((technology) => (
                                        <span key={technology}>
                                            {technology}
                                        </span>
                                    ))}
                                </div>

                                <div className="work-card-footer">
                                    {project.link ? (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-link"
                                        >
                                            {project.linkLabel}
                                            <ArrowUpRight size={18} />
                                        </a>
                                    ) : (
                                        <span className="project-link-pending">
                                            Project in development
                                        </span>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="section contact-section">
                <Container>
                    <SectionHeading
                        eyebrow="Have Something in Mind?"
                        title="Let's build something together."
                        description="Have an idea for a website, application, or custom software solution? I'd be happy to hear about it."
                    />

                    <Link to="/contact" className="button button-primary">
                        Start a Project <ArrowUpRight size={18} />
                    </Link>
                </Container>
            </section>
        </>
    );
}
