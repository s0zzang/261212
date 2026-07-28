interface SectionTitleProps {
  eyebrow: string;
  title: string;
}

export function SectionTitle({ eyebrow, title }: SectionTitleProps) {
  return (
    <div className="mb-9 flex flex-col items-center gap-2 text-center">
      <p className="text-subtitle text-faint tracking-[0.3em] uppercase">
        {eyebrow}
      </p>
      <h2 className="text-title text-ink font-bold">{title}</h2>
    </div>
  );
}
