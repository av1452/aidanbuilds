import { ArrowUpRight } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

const projects = [
    {
        name: "Harrison Smith Productions",
        category: "Client Website",
        description:
            "A modern business website designed to establish an online presence, showcase creative services, and make it easy for potential clients to get in touch.",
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

export default function WorkPage() {
    return (
        <>
            <section className="page-hero">
                <Container>
                    <SectionHeading
                        eyebrow="Selected Work"
                        title="Ideas brought to life."
                        description="A collection of projects, experiments, and digital solutions built with a focus on thoughtful design and practical functionality."
                    />
                </Container>
            </section>

            <section className="section">
                <Container>
                    <div className="work-grid">
                        {projects.map((project) => (
                            <article className="work-card" key={project.name}>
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
                                    <span>Project overview</span>
                                    <ArrowUpRight size={20} />
                                </div>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>
        </>
    );
}
