import { Signal, Wifi, BatteryFull } from "lucide-react";

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-2.5 pb-1 text-[12px] font-semibold text-ink/80 select-none">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={13} />
        <Wifi size={13} />
        <BatteryFull size={15} />
      </div>
    </div>
  );
}

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full flex items-stretch md:items-center justify-center md:py-7 bg-[#eef2f6] md:bg-[radial-gradient(120%_120%_at_50%_0%,#dfe7ee_0%,#eef2f6_55%)]">
      <div className="relative w-full md:w-[392px] h-[100dvh] md:h-[min(848px,94vh)] md:rounded-[46px] md:border-[11px] md:border-[#0B1620] md:shadow-float bg-canvas overflow-hidden flex flex-col">
        {/* notch (desktop frame only) */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[26px] bg-[#0B1620] rounded-b-2xl z-30" />
        <StatusBar />
        <div className="flex-1 flex flex-col min-h-0">{children}</div>
      </div>
    </div>
  );
}
