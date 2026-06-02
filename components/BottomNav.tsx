"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export interface NavItem {
  key: string;
  label: string;
  icon: LucideIcon;
}

export function BottomNav({
  items,
  active,
  onChange,
}: {
  items: NavItem[];
  active: string;
  onChange: (key: string) => void;
}) {
  return (
    <nav className="shrink-0 border-t border-line bg-surface/95 backdrop-blur px-2 pt-1.5 pb-2.5">
      <ul className="flex items-stretch justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.key === active;
          return (
            <li key={item.key} className="flex-1">
              <button
                onClick={() => onChange(item.key)}
                className="w-full flex flex-col items-center gap-1 py-1 group"
              >
                <span
                  className={cn(
                    "grid place-items-center w-12 h-7 rounded-full transition-colors",
                    isActive ? "bg-navy-50" : "bg-transparent",
                  )}
                >
                  <Icon
                    size={20}
                    strokeWidth={isActive ? 2.4 : 2}
                    className={cn(
                      "transition-colors",
                      isActive ? "text-navy" : "text-muted",
                    )}
                  />
                </span>
                <span
                  className={cn(
                    "text-[10.5px] font-medium transition-colors",
                    isActive ? "text-navy font-semibold" : "text-muted",
                  )}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
