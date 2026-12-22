import { useState, type FormEvent } from "react";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "../config/site";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setIsSubmitting(true);
        setSuccessMessage("");
        setErrorMessage("");

        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

        if (!accessKey) {
            setErrorMessage(
                "The contact form is not configured yet. Please email me directly."
            );
            setIsSubmitting(false);
            return;
        }

        const form = event.currentTarget;
        const formData = new FormData(form);
        const projectType = String(formData.get("project_type"));

        formData.append("access_key", accessKey);
        formData.append("subject", `New project inquiry — ${projectType}`);

        try {
            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error("Submission failed");
            }

            form.reset();
            setSuccessMessage(
                "Thanks for reaching out! Your message has been sent. I'll be in touch soon."
            );
        } catch {
            setErrorMessage(
                "Something went wrong while sending your message. Please try again or email me directly."
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <section className="page-hero">
                <Container>
                    <SectionHeading
                        eyebrow="Contact"
                        title="Let's start a conversation."
                        description="Have an idea, a question, or a project in mind? I'd love to hear what you're working on."
                    />
                </Container>
            </section>

            <section className="section">
                <Container>
                    <div className="contact-page-grid">
                        <div className="contact-intro">
                            <span className="eyebrow">Get in Touch</span>
                            <h2>Let's build something meaningful.</h2>
                            <p>
                                Whether you need a new website, an application,
                                or a custom software solution, I'm happy to
                                discuss your ideas and explore how I can help.
                            </p>
                            <p>
                                Tell me a little about what you have in mind
                                using the form, and I'll get back to you as
                                soon as I can.
                            </p>

                            <div className="contact-details">
                                {siteConfig.contact.email && (
                                    <div className="contact-detail">
                                        <Mail size={22} />
                                        <div>
                                            <strong>Email</strong>
                                            <a
                                                href={`mailto:${siteConfig.contact.email}`}
                                            >
                                                {siteConfig.contact.email}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {siteConfig.contact.location && (
                                    <div className="contact-detail">
                                        <MapPin size={22} />
                                        <div>
                                            <strong>Location</strong>
                                            <span>
                                                {siteConfig.contact.location}
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="contact-form-card">
                            <h2>Tell me about your project.</h2>
                            <p className="contact-form-description">
                                Share a few details and I'll follow up with you.
                            </p>

                            <form
                                className="contact-form"
                                onSubmit={handleSubmit}
                            >
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="contact-name">
                                            Your Name
                                        </label>
                                        <input
                                            id="contact-name"
                                            name="name"
                                            type="text"
                                            placeholder="Your name"
                                            autoComplete="name"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="contact-email">
                                            Email Address
                                        </label>
                                        <input
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="project-type">
                                        What can I help you with?
                                    </label>
                                    <select
                                        id="project-type"
                                        name="project_type"
                                        defaultValue=""
                                        required
                                    >
                                        <option value="" disabled>
                                            Select a project type
                                        </option>
                                        <option value="Website Development">
                                            Website Development
                                        </option>
                                        <option value="Application Development">
                                            Application Development
                                        </option>
                                        <option value="Custom Software">
                                            Custom Software
                                        </option>
                                        <option value="Other">
                                            Something Else
                                        </option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="contact-message">
                                        Project Details
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={6}
                                        placeholder="Tell me a little about your idea, goals, or what you need help with..."
                                        required
                                    />
                                </div>

                                <input
                                    type="checkbox"
                                    name="botcheck"
                                    className="hidden"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    aria-hidden="true"
                                />

                                {successMessage && (
                                    <p className="form-status form-success" role="status">
                                        {successMessage}
                                    </p>
                                )}

                                {errorMessage && (
                                    <p className="form-status form-error" role="alert">
                                        {errorMessage}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="button button-primary contact-submit"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting
                                        ? "Sending..."
                                        : "Send Message"}
                                </button>
                            </form>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
