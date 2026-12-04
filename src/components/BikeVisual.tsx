import type { Bike } from "@/lib/types";

const HINT_STYLE: Record<string, string> = {
  "scooter-commute": "from-[#1a1a1a] via-[#2a2a2a] to-[#c8f000]/40",
  "scooter-sport": "from-[#101010] via-[#333] to-[#c8f000]/50",
  "commuter-sporty": "from-[#141414] via-[#222] to-[#9ccc00]/35",
  "naked-street": "from-[#0f0f0f] via-[#1c1c1c] to-[#c8f000]/45",
  "adventure-premium": "from-[#0a0a0a] via-[#1f1f1f] to-[#c8f000]/30",
  "ev-scooter": "from-[#0f0f0f] via-[#163000] to-[#c8f000]/55",
};

export function BikeVisual({
  bike,
  className = "",
}: {
  bike: Bike;
  className?: string;
}) {
  const gradient =
    HINT_STYLE[bike.imageHint ?? ""] ??
    "from-[#0f0f0f] via-[#1a1a1a] to-[#c8f000]/35";

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${gradient} ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_30%_20%,white,transparent_35%)]" />
      <div className="relative flex h-full min-h-[120px] flex-col justify-between p-4 text-white">
        <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--signal)]">
          {bike.category}
        </div>
        <div>
          <div className="text-xs text-white/70">{bike.brand}</div>
          <div className="font-[family-name:var(--font-display)] text-lg font-bold leading-tight">
            {bike.model}
          </div>
        </div>
      </div>
    </div>
  );
}
