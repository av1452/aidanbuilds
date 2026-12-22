import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const projects = [
    {
        name: "Harrison Smith Productions",
        category: "Client Website",
        description:
            "A portfolio showcasing Harrison's photography, videography, and aerial work, while highlighting the creative, marketing, and production services he offers.",
        technologies: ["React", "TypeScript", "CSS"],
    },
    {
        name: "CampusNet",
        category: "Personal Project",
        description:
            "A gamified IT training platform designed to make technical learning more engaging through interactive experiences and practical challenges.",
        technologies: ["Software Development", "Web Applications"],
    },
];

export default function SelectedWork() {
    return (
        <section className="section">
            <Container>
                <SectionHeading
                    eyebrow="Selected Work"
                    title="A look at what I've been building."
                    description="A selection of projects that reflect my interests in software development, thoughtful design, and practical problem-solving."
                />

                <div className="work-grid">
                    {projects.map((project) => (
                        <Link
                            to="/work"
                            className="work-card"
                            key={project.name}
                        >
                            <span className="eyebrow">
                                {project.category}
                            </span>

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
                                <span>Explore project</span>
                                <ArrowUpRight size={20} />
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="selected-work-link">
                    <Link to="/work" className="text-link">
                        View all work <ArrowUpRight size={18} />
                    </Link>
                </div>
            </Container>
        </section>
    );
}
