interface SectionTitleProps {
  eyebrow: string;
  title: string;
  color?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  color = "gray-500",
}: SectionTitleProps) {
  return (
    <div className="mb-5 flex flex-col items-center gap-2 text-center">
      <span className={`mb-4 w-5 border-t border-${color} opacity-70`}></span>
      <p
        className={`font-jost text-subtitle tracking-[0.3em] text-${color} uppercase`}
      >
        {eyebrow}
      </p>
      <h2 className="text-title font-medium">{title}</h2>
    </div>
  );
}
