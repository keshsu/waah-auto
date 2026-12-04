/**
 * Waah Auto — authenticity scrape
 *
 * Pipeline: public fetch → cite → raw store → draft signals
 * Never auto-publishes as verified truth. Humans (or a later verify step)
 * promote drafts into curated bike/article JSON.
 *
 * Usage: npm run scrape
 */

import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as cheerio from "cheerio";
import { SOURCES } from "./sources.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../..");
const researchDir = path.join(root, "data", "research");
const rawDir = path.join(researchDir, "raw");
const siteDataDir = path.join(root, "src", "data", "research");

const UA =
  "Mozilla/5.0 (compatible; WaahAutoResearch/1.0; +https://waahauto.com; authenticity-cited research)";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "user-agent": UA,
      accept: "text/html,application/xhtml+xml",
    },
    redirect: "follow",
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return {
    html: await res.text(),
    finalUrl: res.url,
    status: res.status,
  };
}

function extractSignals(html, source) {
  const $ = cheerio.load(html);
  $("script, style, noscript").remove();

  const title = $("title").first().text().replace(/\s+/g, " ").trim();
  const description =
    $('meta[name="description"]').attr("content")?.trim() ||
    $('meta[property="og:description"]').attr("content")?.trim() ||
    "";

  const headings = [];
  $("h1, h2, h3").each((_, el) => {
    const text = $(el).text().replace(/\s+/g, " ").trim();
    if (text && text.length > 8 && text.length < 180) {
      headings.push({
        tag: el.tagName?.toLowerCase?.() || el.name || "h",
        text,
      });
    }
  });

  const links = [];
  $("a[href]").each((_, el) => {
    const text = $(el).text().replace(/\s+/g, " ").trim();
    let href = $(el).attr("href") || "";
    if (!text || text.length < 12) return;
    try {
      href = new URL(href, source.url).toString();
    } catch {
      return;
    }
    if (!href.startsWith("http")) return;
    links.push({ text: text.slice(0, 160), href });
  });

  // Prefer in-domain article-ish links
  const host = new URL(source.url).host.replace(/^www\./, "");
  const uniqueLinks = [];
  const seen = new Set();
  for (const link of links) {
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    const linkHost = new URL(link.href).host.replace(/^www\./, "");
    if (linkHost !== host) continue;
    uniqueLinks.push(link);
    if (uniqueLinks.length >= 20) break;
  }

  const priceMentions = [];
  const bodyText = $("body").text().replace(/\s+/g, " ");
  const priceRegex =
    /(?:Rs\.?|NPR|NRs\.?)\s*([\d,]+(?:\.\d+)?)\s*(?:Lakh|lakh)?/gi;
  let match;
  while ((match = priceRegex.exec(bodyText)) && priceMentions.length < 30) {
    priceMentions.push(match[0].replace(/\s+/g, " ").trim());
  }

  return {
    title,
    description,
    headings: headings.slice(0, 25),
    articleLinks: uniqueLinks,
    priceMentions: [...new Set(priceMentions)].slice(0, 20),
  };
}

function fingerprint(payload) {
  return createHash("sha256")
    .update(JSON.stringify(payload))
    .digest("hex")
    .slice(0, 16);
}

async function main() {
  await mkdir(rawDir, { recursive: true });
  await mkdir(siteDataDir, { recursive: true });

  const scrapedAt = new Date().toISOString();
  const results = [];

  for (const source of SOURCES) {
    process.stdout.write(`Fetching ${source.name}… `);
    try {
      const { html, finalUrl, status } = await fetchHtml(source.url);
      const signals = extractSignals(html, source);
      const record = {
        authenticity: {
          stage: "raw",
          verified: false,
          policy:
            "Cited public pull only. Not auto-published as verified Waah Auto truth.",
        },
        source,
        scrapedAt,
        httpStatus: status,
        finalUrl,
        contentHash: fingerprint(signals),
        signals,
      };

      const fileName = `${scrapedAt.slice(0, 10)}_${source.id}.json`;
      await writeFile(
        path.join(rawDir, fileName),
        JSON.stringify(record, null, 2),
        "utf8",
      );

      results.push({
        id: source.id,
        name: source.name,
        type: source.type,
        url: source.url,
        finalUrl,
        ok: true,
        title: signals.title,
        description: signals.description,
        headingCount: signals.headings.length,
        linkCount: signals.articleLinks.length,
        priceMentionCount: signals.priceMentions.length,
        topHeadings: signals.headings.slice(0, 8),
        topLinks: signals.articleLinks.slice(0, 8),
        priceMentions: signals.priceMentions.slice(0, 8),
        rawFile: `data/research/raw/${fileName}`,
      });
      console.log("ok");
    } catch (error) {
      console.log("fail");
      results.push({
        id: source.id,
        name: source.name,
        type: source.type,
        url: source.url,
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      });
    }

    await sleep(1500);
  }

  const latest = {
    scrapedAt,
    pipeline: [
      "1. Scrape public pages with citation metadata",
      "2. Store raw JSON (immutable research log)",
      "3. Draft signals for editors",
      "4. Human verify → promote into bikes/articles",
      "5. Publish with source links + dates",
    ],
    sourcesAttempted: SOURCES.length,
    sourcesOk: results.filter((r) => r.ok).length,
    results,
  };

  await writeFile(
    path.join(researchDir, "latest.json"),
    JSON.stringify(latest, null, 2),
    "utf8",
  );
  await writeFile(
    path.join(siteDataDir, "latest.json"),
    JSON.stringify(latest, null, 2),
    "utf8",
  );

  console.log(
    `\nDone. ${latest.sourcesOk}/${latest.sourcesAttempted} sources ok.`,
  );
  console.log(`Site feed: src/data/research/latest.json`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
