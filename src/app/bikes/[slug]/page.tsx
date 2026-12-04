import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DownloadButton } from "@/components/DownloadButton";
import { JourneyCard } from "@/components/infographics/JourneyCard";
import { PriceHistoryCard } from "@/components/infographics/PriceHistoryCard";
import { getAllSlugs, getBikeBySlug } from "@/data/bikes";
import { bikeDisplayName, formatNpr } from "@/lib/format";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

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
  const priceCardId = `price-${bike.slug}`;
  const journeyCardId = `journey-${bike.slug}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/" className="text-sm text-teal-700 hover:underline">
        ← All bikes
      </Link>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
            {bike.brand} · {bike.category}
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-semibold text-slate-900 sm:text-4xl">
            {name}
          </h1>
          <p className="mt-3 max-w-3xl text-slate-700">{bike.summary}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm">
          <div className="text-slate-500">Current list (NPR)</div>
          <div className="text-xl font-semibold text-slate-900">
            {formatNpr(bike.currentPriceNpr)}
          </div>
          {bike.sampleData ? (
            <div className="mt-1 text-xs text-amber-700">Sample data</div>
          ) : null}
        </div>
      </div>

      <section className="mt-8 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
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
              className="text-teal-700 hover:underline"
            >
              Open compare
            </Link>
          }
        />
      </section>

      <section className="mt-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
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
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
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

      <section className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-slate-900">
          Sources
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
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
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-1 text-sm font-medium text-slate-900">{value}</div>
    </div>
  );
}
