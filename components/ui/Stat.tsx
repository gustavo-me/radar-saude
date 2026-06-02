import { cn } from "@/lib/cn";

export function Stat({
  label,
  value,
  hint,
  trend,
  icon,
  accent = "navy",
}: {
  label: string;
  value: string;
  hint?: string;
  trend?: number;
  icon?: React.ReactNode;
  accent?: "navy" | "brand";
}) {
  const trendUp = (trend ?? 0) >= 0;
  return (
    <div className="rounded-2xl bg-surface border border-line shadow-card p-3.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-muted leading-tight">
          {label}
        </span>
        {icon && (
          <span
            className={cn(
              "grid place-items-center w-7 h-7 rounded-lg",
              accent === "brand"
                ? "bg-brand-50 text-brand-600"
                : "bg-navy-50 text-navy",
            )}
          >
            {icon}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-end gap-1.5">
        <span className="text-2xl font-bold text-ink tracking-tight leading-none">
          {value}
        </span>
        {typeof trend === "number" && (
          <span
            className={cn(
              "text-[11px] font-semibold mb-0.5",
              trendUp ? "text-pos" : "text-neg",
            )}
          >
            {trendUp ? "▲" : "▼"} {Math.abs(trend).toLocaleString("pt-BR")}
          </span>
        )}
      </div>
      {hint && <p className="mt-1 text-[11px] text-muted">{hint}</p>}
    </div>
  );
}
