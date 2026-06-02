export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full flex items-stretch md:items-center justify-center md:py-7 bg-[#eef2f6] md:bg-[radial-gradient(120%_120%_at_50%_0%,#dfe7ee_0%,#eef2f6_55%)]">
      <div className="relative w-full md:w-[392px] h-[100dvh] md:h-[min(848px,94vh)] md:rounded-[46px] md:border-[11px] md:border-[#0B1620] md:shadow-float bg-canvas overflow-hidden flex flex-col">
        {/* notch (desktop frame only) */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[26px] bg-[#0B1620] rounded-b-2xl z-30" />
        {/* espaço para o notch no frame de desktop */}
        <div className="hidden md:block shrink-0 h-3.5" />
        <div className="flex-1 flex flex-col min-h-0">{children}</div>
      </div>
    </div>
  );
}
