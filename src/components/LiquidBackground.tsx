"use client";

export default function LiquidBackground() {
  return (
    <div
      className="ambient-background fixed inset-0 pointer-events-none -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[#eef3fb] dark:bg-[#070b14] transition-colors duration-700" />

      {/* Slow, soft color fields create the floating blurred backdrop. */}
      <div className="ambient-orb ambient-orb-cyan absolute -left-[18rem] -top-[17rem] h-[38rem] w-[38rem] rounded-full bg-cyan-400/35 dark:bg-sky-500/20 blur-[110px] animate-fluid-1" />
      <div className="ambient-orb ambient-orb-violet absolute -right-[18rem] top-[8%] h-[42rem] w-[42rem] rounded-full bg-violet-400/30 dark:bg-violet-600/20 blur-[130px] animate-fluid-2" />
      <div className="ambient-orb ambient-orb-amber absolute -left-[10rem] top-[48%] h-[34rem] w-[34rem] rounded-full bg-amber-300/30 dark:bg-orange-500/15 blur-[120px] animate-fluid-3" />
      <div className="ambient-orb ambient-orb-blue absolute -bottom-[22rem] right-[12%] h-[44rem] w-[44rem] rounded-full bg-blue-400/30 dark:bg-cyan-700/20 blur-[140px] animate-fluid-4" />

      <div className="ambient-grain absolute inset-0" />
      <div className="ambient-vignette absolute inset-0" />
    </div>
  );
}
