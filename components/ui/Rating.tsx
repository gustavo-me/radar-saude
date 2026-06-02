import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function RatingStars({
  nota,
  size = 14,
  showValue = false,
}: {
  nota: number;
  size?: number;
  showValue?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="inline-flex">
        {[1, 2, 3, 4, 5].map((i) => {
          const filled = nota >= i - 0.25;
          const half = !filled && nota >= i - 0.75;
          return (
            <Star
              key={i}
              size={size}
              className={cn(
                filled || half ? "text-amber-400" : "text-line",
              )}
              fill={filled ? "#FBBF24" : half ? "url(#half)" : "none"}
              strokeWidth={2}
            />
          );
        })}
      </span>
      {showValue && (
        <span className="text-[12px] font-semibold text-ink">
          {nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}
        </span>
      )}
    </span>
  );
}

/** Barra de sentimento (positivas / neutras / negativas). */
export function SentimentBar({
  pos,
  neu,
  neg,
  height = 8,
}: {
  pos: number;
  neu: number;
  neg: number;
  height?: number;
}) {
  return (
    <div
      className="flex w-full overflow-hidden rounded-full bg-canvas"
      style={{ height }}
    >
      <div style={{ width: `${pos}%`, background: "#16A34A" }} />
      <div style={{ width: `${neu}%`, background: "#F59E0B" }} />
      <div style={{ width: `${neg}%`, background: "#EF4444" }} />
    </div>
  );
}
