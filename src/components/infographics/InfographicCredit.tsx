import { SITE } from "@/lib/site";

export function InfographicCredit() {
  return (
    <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-[11px] text-slate-500">
      <span>
        Source: {SITE.credit} · Free with credit · {SITE.urlHint}
      </span>
      <span className="font-medium text-[#0f0f0f]">{SITE.name}</span>
    </div>
  );
}
