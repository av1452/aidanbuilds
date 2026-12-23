type SectionHeadingProps = {
    eyebrow?: string;
    title: string;
    description?: string;
    as?: "h1" | "h2";
};

export default function SectionHeading({
    eyebrow,
    title,
    description,
    as: Tag = "h2",
}: SectionHeadingProps) {
    return (
        <div className="section-heading">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <Tag>{title}</Tag>
            {description && <p>{description}</p>}
        </div>
    );
}
