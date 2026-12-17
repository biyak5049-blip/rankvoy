export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  const aligned = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-2xl ${aligned}`}>
      {eyebrow ? (
        <p className="text-sm font-semibold tracking-wide text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
