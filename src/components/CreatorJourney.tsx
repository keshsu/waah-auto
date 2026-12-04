import Link from "next/link";

const STEPS = [
  {
    id: "why",
    title: "Why you are here",
    need: "You need Nepal-true context — not India YouTube prices, not a random Facebook seller screenshot.",
    collect: "A clear answer: what launched, what sells, what’s expensive, what’s coming.",
    action: { href: "/news", label: "Start in News" },
    visual: "NEWS",
  },
  {
    id: "guide",
    title: "What guides you",
    need: "You need evolution: what this bike was on Nepal roads, and what it is now.",
    collect: "A then→now angle people feel — nostalgia plus today’s machine.",
    action: { href: "/bikes/bajaj-pulsar-n160", label: "See Pulsar evolution" },
    visual: "THEN→NOW",
  },
  {
    id: "graphics",
    title: "What you collect",
    need: "You need assets — evolution cards, price graphs, A vs B — ready for Reels/Shorts.",
    collect: "PNG downloads with Waah Auto credit. Less Canva time. More publish time.",
    action: { href: "/compare", label: "Build a graphic" },
    visual: "PNG",
  },
  {
    id: "idea",
    title: "What this product is",
    need: "Waah Auto = Nepal bike media + research toolkit under Waah Innovations.",
    collect: "Trust for your audience. A source you can cite. A brand that compounds with every post.",
    action: { href: "/about", label: "Product idea" },
    visual: "WAAH",
  },
] as const;

export function CreatorJourney() {
  return (
    <section className="border-b border-[var(--border)] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--signal-deep)]">
            Creator / rider path
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold text-[var(--ink)] sm:text-4xl">
            You came for answers. Leave with a story and a graphic.
          </h2>
          <p className="mt-3 text-[var(--soft)]">
            If you are researching a bike for yourself — or scripting a video —
            this is the loop Waah Auto is built for.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <div
              key={step.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--muted)]"
            >
              <div className="relative flex h-28 items-end bg-[var(--ink)] p-4 text-white">
                <div
                  className="pointer-events-none absolute right-3 top-3 font-[family-name:var(--font-display)] text-5xl font-extrabold text-white/10"
                  aria-hidden
                >
                  0{index + 1}
                </div>
                <div className="relative">
                  <div className="rounded-md bg-[var(--signal)] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[var(--ink)]">
                    {step.visual}
                  </div>
                  <div className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold leading-tight">
                    {step.title}
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--mist)]">
                  The need
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">
                  {step.need}
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[var(--mist)]">
                  You collect
                </p>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-[var(--soft)]">
                  {step.collect}
                </p>
                <Link
                  href={step.action.href}
                  className="mt-5 inline-flex text-sm font-bold text-[var(--ink)] underline decoration-[var(--signal)] underline-offset-4 hover:text-[var(--signal-deep)]"
                >
                  {step.action.label} →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--ink)] text-white">
          <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
            <div className="p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--signal)]">
                Mini guide
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">
                How a creator uses Waah Auto in 10 minutes
              </h3>
              <ol className="mt-5 space-y-3 text-sm leading-relaxed text-[#d4d4d4]">
                <li>
                  <span className="font-semibold text-[var(--signal)]">1.</span>{" "}
                  Open Rankings or Upcoming — pick a hook (“most selling”, “most
                  expensive”, “coming to Nepal”).
                </li>
                <li>
                  <span className="font-semibold text-[var(--signal)]">2.</span>{" "}
                  Search two models → Compare → download the PNG card.
                </li>
                <li>
                  <span className="font-semibold text-[var(--signal)]">3.</span>{" "}
                  Open a model page → download price graph or journey timeline.
                </li>
                <li>
                  <span className="font-semibold text-[var(--signal)]">4.</span>{" "}
                  Keep the Waah Auto credit on screen — your audience gets a
                  source; you get a repeatable format.
                </li>
              </ol>
            </div>
            <div className="border-t border-white/10 p-6 md:border-l md:border-t-0 sm:p-8">
              <div className="rounded-xl border border-dashed border-[var(--signal)]/50 bg-black/40 p-5">
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal)]">
                  Sample graphic frame
                </div>
                <div className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold">
                  Pulsar N160 vs MT-15
                </div>
                <div className="mt-4 space-y-2 text-sm text-[#cfcfcf]">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Price story</span>
                    <span className="text-[var(--signal)]">Graph PNG</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Head-to-head</span>
                    <span className="text-[var(--signal)]">Compare PNG</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Model journey</span>
                    <span className="text-[var(--signal)]">Timeline PNG</span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-[#8e8e8e]">
                  Source: Waah Auto · free with credit · waahauto.com
                </p>
              </div>
              <Link
                href="/compare?a=bajaj-pulsar-n160&b=yamaha-mt-15"
                className="mt-4 inline-flex rounded-xl bg-[var(--signal)] px-5 py-2.5 text-sm font-bold text-[var(--ink)] hover:brightness-110"
              >
                Try this compare graphic
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
