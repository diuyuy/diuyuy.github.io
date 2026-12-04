type TagProps = {
  label: string;
  variant?: "default" | "accent";
};

const VARIANT_CLASS = {
  default: "border-border bg-surface text-fg-muted",
  accent: "border-accent/30 bg-accent-soft text-accent",
} as const;

export default function Tag({ label, variant = "default" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs ${VARIANT_CLASS[variant]}`}
    >
      {label}
    </span>
  );
}
