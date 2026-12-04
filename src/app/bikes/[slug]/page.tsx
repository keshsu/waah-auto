import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BikeVisual } from "@/components/BikeVisual";
import { DownloadButton } from "@/components/DownloadButton";
import { EvolutionStory } from "@/components/infographics/EvolutionStory";
import { JourneyCard } from "@/components/infographics/JourneyCard";
import { PriceHistoryCard } from "@/components/infographics/PriceHistoryCard";
import { getBikeBySlug } from "@/data/bikes";
import { getEvolutionEras } from "@/lib/evolution";
import { bikeDisplayName, formatNpr } from "@/lib/format";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const bike = getBikeBySlug(slug);
  if (!bike) return { title: "Bike not found" };
  const name = bikeDisplayName(bike.brand, bike.model);
  return {
    title: `${name} price in Nepal`,
    description: `${name} Nepal price, specs, history, and downloadable infographics. ${bike.summary}`,
  };
}

export default async function BikePage({ params }: Props) {
  const { slug } = await params;
  const bike = getBikeBySlug(slug);
  if (!bike) notFound();

  const name = bikeDisplayName(bike.brand, bike.model);
  const eras = getEvolutionEras(bike);
  const priceCardId = `price-${bike.slug}`;
  const journeyCardId = `journey-${bike.slug}`;
  const evolutionCardId = `evolution-${bike.slug}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/bikes"
        className="text-sm font-medium text-[var(--signal-deep)] hover:underline"
      >
        ← Bike catalog
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--signal-deep)]">
            {bike.brand} · {bike.category}
            {bike.lineageName ? ` · ${bike.lineageName}` : ""}
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
            {name}
          </h1>
          <p className="mt-3 max-w-3xl text-[var(--soft)]">{bike.summary}</p>
          <p className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--muted)] px-4 py-3 text-sm text-[var(--ink)]">
            <strong>Waah theme:</strong> feel the past on Nepal roads, then see
            what this model is now — evolution first, price second.
          </p>
        </div>
        <div className="space-y-3">
          <BikeVisual bike={bike} className="h-48" />
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--paper)] px-4 py-3 text-sm shadow-sm">
            <div className="text-[var(--mist)]">Current list (NPR)</div>
            <div className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink)]">
              {formatNpr(bike.currentPriceNpr)}
            </div>
            {bike.sampleData ? (
              <div className="mt-1 text-xs text-[var(--signal-deep)]">
                Sample data · photos coming via press/own shoots
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <section className="mt-8 grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-5 sm:grid-cols-2 lg:grid-cols-4">
        <Spec label="Engine" value={`${bike.specs.engineCc} cc`} />
        <Spec label="Power" value={`${bike.specs.powerBhp} bhp`} />
        <Spec label="Mileage" value={`${bike.specs.mileageKmpl} km/l`} />
        <Spec label="ABS / safety" value={bike.specs.abs} />
        <Spec label="Fuel" value={bike.specs.fuelType} />
        <Spec label="Gearbox" value={bike.specs.transmission} />
        <Spec label="Nepal launch" value={String(bike.nepalLaunchYear)} />
        <Spec
          label="Compare"
          value={
            <Link
              href={`/compare?a=${bike.slug}&b=yamaha-mt-15`}
              className="font-medium text-[var(--signal-deep)] hover:underline"
            >
              Open compare
            </Link>
          }
        />
      </section>

      <section className="mt-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink)]">
              Evolution — then → now
            </h2>
            <p className="text-sm text-[var(--soft)]">
              This is the emotional core: what it was, what you see today.
            </p>
          </div>
          <DownloadButton
            targetId={evolutionCardId}
            filename={`${bike.slug}-evolution`}
            label="Download evolution PNG"
          />
        </div>
        <div className="overflow-x-auto pb-2">
          <EvolutionStory
            bike={bike}
            eras={eras}
            cardId={evolutionCardId}
          />
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink)]">
            Price history infographic
          </h2>
          <DownloadButton
            targetId={priceCardId}
            filename={`${bike.slug}-price-history`}
          />
        </div>
        <div className="overflow-x-auto pb-2">
          <PriceHistoryCard bike={bike} cardId={priceCardId} />
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink)]">
            Journey infographic
          </h2>
          <DownloadButton
            targetId={journeyCardId}
            filename={`${bike.slug}-journey`}
          />
        </div>
        <div className="overflow-x-auto pb-2">
          <JourneyCard bike={bike} cardId={journeyCardId} />
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-5">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink)]">
          Sources
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--soft)]">
          {bike.sources.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Spec({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-[var(--mist)]">{label}</div>
      <div className="mt-1 text-sm font-medium text-[var(--ink)]">{value}</div>
    </div>
  );
}
