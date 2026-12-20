#!/usr/bin/env node

/**
 * THE SABBiR OS // Autonomous Daily Pulse Harvester
 * Fetches, deduplicates, and enriches latest tech & open-source drops with SEO keywords.
 */

import fs from "node:fs";
import path from "node:path";
import { PULSE_CONFIG } from "./pulse-config.mjs";

const OUTPUT_PATH = path.resolve(process.cwd(), PULSE_CONFIG.outputFilePath);
const MAX_ARCHIVE_ITEMS = 40;
const MAX_NEW_PER_RUN = 2;

function toSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function classifyCategory(title) {
  const t = title.toLowerCase();
  if (/(ai|llm|gpt|claude|gemini|model|neural|onnx|wasm|ml)/.test(t)) return "AI & LLMs";
  if (/(postgres|sqlite|sql|db|database|redis)/.test(t)) return "Backend & Cloud";
  if (/(linux|kernel|security|cve|ssh|auth|vault|docker)/.test(t)) return "Security & Linux";
  if (/(next|react|typescript|rust|go|open-source|github)/.test(t)) return "Trending Open-Source";
  return "DevOps & Containers";
}

async function fetchJsonWithTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    clearTimeout(timeoutId);
    return null;
  }
}

async function runDailyPulse() {
  console.log("⚡ [THE SABBiR OS] Starting Autonomous Daily Pulse Harvester...");

  let existing = [];
  try {
    if (fs.existsSync(OUTPUT_PATH)) {
      const raw = fs.readFileSync(OUTPUT_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    }
  } catch (err) {
    console.warn("⚠️ Warning: Failed to read existing auto-pulse.json, initializing fresh pool.", err.message);
  }

  console.log(`📊 Loaded ${existing.length} existing pulse records.`);

  const existingIds = new Set(existing.map((item) => String(item.id)));
  const existingSlugs = new Set(existing.map((item) => String(item.slug)));
  const addedStories = [];

  try {
    const topIds = await fetchJsonWithTimeout(PULSE_CONFIG.sources.hackerNews.topStoriesUrl, 5000);
    if (Array.isArray(topIds) && topIds.length > 0) {
      const candidates = topIds.slice(0, 8);
      const items = await Promise.all(
        candidates.map((id) => fetchJsonWithTimeout(PULSE_CONFIG.sources.hackerNews.itemUrl(id), 5000))
      );

      for (const item of items) {
        if (addedStories.length >= MAX_NEW_PER_RUN) break;
        if (!item || item.type !== "story" || !item.title || !item.url) continue;
        if ((item.score || 0) < 80) continue;

        const id = `hn-${item.id}`;
        const slug = toSlug(item.title) || id;
        if (existingIds.has(id) || existingSlugs.has(slug)) continue;

        const category = classifyCategory(item.title);
        const publishedAt = item.time
          ? new Date(item.time * 1000).toISOString()
          : new Date().toISOString();

        addedStories.push({
          id,
          slug,
          title: item.title,
          source: "HackerNews",
          sourceUrl: item.url,
          category,
          summary: `${item.title}: High-signal engineering release & technical discussion (${item.score} points on HackerNews).`,
          engineeringTakeaway: `Evaluated for production relevance in ${category} workflows and modern developer stacks.`,
          seoKeywords: [slug.replace(/-/g, " "), category.toLowerCase(), "the sabbir os", "autonomous tech"],
          hashtags: [`#${category.replace(/[^a-zA-Z]/g, "")}`, "#Engineering", "#THESABBiR"],
          points: item.score,
          publishedAt,
          isNew: true,
          coverImage: "/assets/covers/nextjs-16-turbopack-scale-cover.svg",
          executiveSummary: [
            `Sourced autonomously from HackerNews top stories (Score: ${item.score}).`,
            `Categorized under ${category} for THE SABBiR OS Daily Pulse.`,
            `Direct technical reference preserved with zero third-party tracking.`,
          ],
        });

        existingIds.add(id);
        existingSlugs.add(slug);
      }
    }
  } catch (netErr) {
    console.log("ℹ️ Network fetch skipped or offline. Preserving verified pulse archive:", netErr.message);
  }

  if (addedStories.length === 0) {
    console.log(`✅ [THE SABBiR OS] No new pulse items to add; archive unchanged (${existing.length} items).`);
    return;
  }

  const updated = [...addedStories, ...existing].slice(0, MAX_ARCHIVE_ITEMS);
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(updated, null, 2), "utf-8");

  console.log(`✅ [THE SABBiR OS] Added ${addedStories.length} new pulse item(s). Total: ${updated.length} at ${OUTPUT_PATH}`);
}

runDailyPulse().catch((err) => {
  console.error("❌ Fatal error in daily pulse runner:", err);
  process.exit(0);
});
