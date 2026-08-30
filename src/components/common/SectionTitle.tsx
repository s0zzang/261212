interface SectionTitleProps {
  eyebrow: string;
  title: string;
  color?: "gray-500" | "white";
}

const COLOR_CLASSES = {
  "gray-500": { border: "border-gray-500", text: "text-gray-500" },
  white: { border: "border-white", text: "text-white" },
} as const;

export function SectionTitle({
  eyebrow,
  title,
  color = "gray-500",
}: SectionTitleProps) {
  const { border, text } = COLOR_CLASSES[color];

  return (
    <div className="mb-5 flex flex-col items-center gap-2 text-center">
      <span className={`mb-4 w-5 border-t ${border} opacity-70`}></span>
      <p
        className={`font-jost text-subtitle tracking-[0.3em] ${text} uppercase`}
      >
        {eyebrow}
      </p>
      <h2 className="text-title font-medium">{title}</h2>
    </div>
  );
}
