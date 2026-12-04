"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Bike } from "@/lib/types";
import { bikeDisplayName, formatNpr } from "@/lib/format";
import { InfographicCredit } from "./InfographicCredit";

type Props = {
  bike: Bike;
  cardId: string;
};

export function PriceHistoryCard({ bike, cardId }: Props) {
  const data = bike.priceHistory.map((point) => ({
    ...point,
    label: point.date,
  }));

  return (
    <div
      id={cardId}
      className="w-full max-w-[1200px] rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm"
      style={{ width: 1200 }}
    >
      <div className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#6f8800]">
        Price history · Nepal (NPR)
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
        {bikeDisplayName(bike.brand, bike.model)}
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        Current list: {formatNpr(bike.currentPriceNpr)}
        {bike.sampleData ? " · Sample dataset — verify before publishing" : ""}
      </p>
      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" tick={{ fontSize: 12 }} stroke="#64748b" />
            <YAxis
              tick={{ fontSize: 12 }}
              stroke="#64748b"
              tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
              width={48}
            />
            <Tooltip
              formatter={(value) => formatNpr(Number(value))}
              labelFormatter={(label) => `Date: ${label}`}
            />
            <Line
              type="monotone"
              dataKey="priceNpr"
              stroke="#0f0f0f"
              strokeWidth={3}
              dot={{ r: 4, fill: "#c8f000", stroke: "#0f0f0f", strokeWidth: 1 }}
              name="Price"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <InfographicCredit />
    </div>
  );
}
