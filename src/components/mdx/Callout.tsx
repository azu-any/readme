import type { ReactNode } from "react";
import { Accessibility, Compass, Puzzle } from "lucide-react";

type CalloutVariant = "insight" | "constraint" | "a11y";

interface CalloutProps {
  variant?: CalloutVariant;
  title?: string;
  children: ReactNode;
}

const VARIANT_STYLES: Record<
  CalloutVariant,
  { container: string; labelColor: string; Icon: typeof Puzzle }
> = {
  insight: {
    container: "border-teal-dark/25 bg-seafoam/55",
    labelColor: "text-teal-dark",
    Icon: Puzzle,
  },
  constraint: {
    container: "border-line bg-lilac-soft/70",
    labelColor: "text-ink",
    Icon: Compass,
  },
  a11y: {
    container: "border-line bg-surface",
    labelColor: "text-teal-dark",
    Icon: Accessibility,
  },
};

export function Callout({
  variant = "insight",
  title,
  children,
}: CalloutProps) {
  const { container, labelColor, Icon } = VARIANT_STYLES[variant];

  return (
    <aside
      className={`my-7 rounded-[12px] border px-5 py-4 ${container}`}
    >
      {title && (
        <p
          className={`mb-2 flex items-center gap-2 text-[13px] font-semibold tracking-[-0.01em] ${labelColor}`}
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{title}</span>
        </p>
      )}
      <div className="callout-body text-[15.5px] leading-[1.7] text-ink-soft">
        {children}
      </div>
    </aside>
  );
}
