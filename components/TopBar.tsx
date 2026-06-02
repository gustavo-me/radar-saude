"use client";

import { LogOut } from "lucide-react";

export function TopBar({
  title,
  subtitle,
  onExit,
  right,
}: {
  title: string;
  subtitle?: string;
  onExit?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <header className="shrink-0 px-4 pt-2 pb-3 bg-surface border-b border-line">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[19px] font-bold text-ink tracking-tight leading-tight truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[12px] text-muted truncate">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {right}
          {onExit && (
            <button
              onClick={onExit}
              aria-label="Trocar perfil"
              className="grid place-items-center w-9 h-9 rounded-full bg-canvas text-muted hover:text-navy hover:bg-navy-50 transition-colors"
            >
              <LogOut size={17} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
