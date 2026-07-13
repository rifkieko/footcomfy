import { Reveal } from "@/components/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <Reveal direction="up">
      <div className={`flex max-w-2xl flex-col ${alignment}`}>
        <span className="inline-flex items-center rounded-full bg-secondary/10 px-3.5 py-1 text-sm font-semibold uppercase tracking-wide text-secondary">
          {eyebrow}
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary text-balance sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
