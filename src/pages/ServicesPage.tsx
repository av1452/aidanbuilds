import {
    ArrowRight,
    Code,
    Laptop,
    Workflow,
} from "lucide-react";

import { Link } from "react-router-dom";

import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

const services = [
    {
        icon: Laptop,
        title: "Website Development",
        description:
            "I build modern, responsive websites that communicate what you do, showcase your work, and make it easy for visitors to find the information they need.",
        details: [
            "Business and professional websites",
            "Portfolio and personal websites",
            "Responsive layouts for desktop and mobile",
            "Clear navigation and calls to action",
        ],
    },
    {
        icon: Code,
        title: "Application Development",
        description:
            "When an off-the-shelf solution doesn't quite fit, a custom application can provide a better way to get things done. I develop applications around specific ideas, requirements, and workflows, with an emphasis on usability and functionality.",
        details: [
            "Custom web applications",
            "Interactive tools and features",
            "User-focused application interfaces",
            "Database integration and external services",
        ],
    },
    {
        icon: Workflow,
        title: "Custom Software Solutions",
        description:
            "I develop practical software solutions tailored to specific needs, helping simplify processes, address technical challenges, and make everyday tasks more efficient.",
        details: [
            "Software tailored to specific needs",
            "Workflow and process improvements",
            "Database-driven solutions",
            "Hardware and software integration",
        ],
    },
];

export default function ServicesPage() {
    return (
        <>
            <section className="page-hero">
                <Container>
                    <SectionHeading
                        eyebrow="My Services"
                        title="Technology built around your needs."
                        description="From a new website to a custom application, I can help turn your ideas and requirements into practical digital solutions."
                    />
                </Container>
            </section>

            <section className="section">
                <Container>
                    <div className="services-grid">
                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <article
                                    className="service-card"
                                    key={service.title}
                                >
                                    <div className="service-icon">
                                        <Icon size={28} />
                                    </div>

                                    <h3>{service.title}</h3>

                                    <p>{service.description}</p>

                                    <ul>
                                        {service.details.map((detail) => (
                                            <li key={detail}>{detail}</li>
                                        ))}
                                    </ul>

                                    <Link
                                        to="/contact"
                                        className="text-link"
                                    >
                                        Discuss a project <ArrowRight size={18} />
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </Container>
            </section>

            <section className="section contact-section">
                <Container>
                    <SectionHeading
                        eyebrow="Next Step"
                        title="Not sure where to start?"
                        description="You don't need to have every detail figured out. Share your idea, tell me what you're trying to accomplish, and we can work out an approach that makes sense for your project."
                    />

                    <Link to="/contact" className="button button-primary">
                        Discuss Your Project <ArrowRight size={18} />
                    </Link>
                </Container>
            </section>
        </>
    );
}
