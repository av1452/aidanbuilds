import {
    ArrowRight,
    Code,
    Laptop,
    Workflow,
} from "lucide-react";

import { Link } from "react-router-dom";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const services = [
    {
        icon: Laptop,
        title: "Website Development",
        description:
            "Modern, responsive websites designed to establish your online presence, showcase what you do, and create a great experience for visitors.",
    },
    {
        icon: Code,
        title: "Application Development",
        description:
            "Custom applications built around your ideas, requirements, and workflows, with an emphasis on functionality and usability.",
    },
    {
        icon: Workflow,
        title: "Custom Software Solutions",
        description:
            "Practical software solutions that address technical challenges, simplify processes, and help make everyday work easier.",
    },
];

export default function Services() {
    return (
        <section className="section services-section">
            <Container>
                <SectionHeading
                    eyebrow="What I Do"
                    title="Digital solutions built around your needs."
                    description="From websites to custom applications, I focus on building useful, thoughtfully designed technology that serves a purpose."
                />

                <div className="services-grid">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <article className="service-card" key={service.title}>
                                <div className="service-icon">
                                    <Icon size={28} />
                                </div>

                                <h3>{service.title}</h3>

                                <p>{service.description}</p>

                                <Link to="/services" className="text-link">
                                    Explore services <ArrowRight size={18} aria-hidden="true" />
                                </Link>
                            </article>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
