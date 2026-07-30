interface SectionTitleProps {
  eyebrow: string;
  title: string;
}

export function SectionTitle({ eyebrow, title }: SectionTitleProps) {
  return (
    <div className="mb-9 flex flex-col items-center gap-2 text-center">
      <p className="font-anonymous-pro text-subtitle tracking-[0.3em] text-gray-500 uppercase">
        {eyebrow}
      </p>
      <h2 className="text-title font-medium">{title}</h2>
    </div>
  );
}
