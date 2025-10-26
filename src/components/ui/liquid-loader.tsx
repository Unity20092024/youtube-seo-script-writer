import React from "react";

type LiquidLoadingProps = {
  show: boolean;
  label?: string;
};

export function LiquidLoading({ show, label = "AI writing..." }: LiquidLoadingProps) {
  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-14 z-50 flex justify-center">
      <div className="pointer-events-auto rounded-2xl border border-border/60 bg-card/80 backdrop-blur-md shadow-lg px-6 py-3 flex items-center gap-3">
        {/* Liquid blobs */}
        <div className="relative h-8 w-8">
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-500 to-fuchsia-500 opacity-90 animate-pulse" />
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-400 blur-md opacity-60 animate-[liquid_2.2s_ease-in-out_infinite]" />
          <span className="absolute inset-0 rounded-full border-2 border-pink-400/40 animate-[ripple_1.8s_ease-out_infinite]" />
        </div>

        {/* Text */}
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">{label}</span>
          <span className="text-xs text-muted-foreground">Streaming tokens into the editor…</span>
        </div>
      </div>
    </div>
  );
}
