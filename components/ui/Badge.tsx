import { cn } from "@/lib/cn";

export function Badge({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "brand" | "navy" | "warn" | "danger";
}) {
  const tones: Record<string, string> = {
    neutral: "bg-canvas text-muted border-line",
    brand: "bg-brand-50 text-brand-700 border-brand-50",
    navy: "bg-navy-50 text-navy border-navy-50",
    warn: "bg-[#FEFCE8] text-[#A16207] border-[#FEF9C3]",
    danger: "bg-[#FEF2F2] text-[#B91C1C] border-[#FEE2E2]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
