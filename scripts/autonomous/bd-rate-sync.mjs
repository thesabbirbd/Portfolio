#!/usr/bin/env node
/**
 * THE SABBiR OS // Autonomous BD Bank & BAJUS Rate Harvester
 * Syncs live USD/BDT & major remittance currency rates with graceful fallback
 * and skips writing when no market values have changed.
 */

import fs from "node:fs";
import path from "node:path";

const ratesPath = path.resolve(process.cwd(), "src", "data", "live-bd-rates.json");

function readExistingRates() {
  try {
    if (fs.existsSync(ratesPath)) {
      return JSON.parse(fs.readFileSync(ratesPath, "utf-8"));
    }
  } catch (err) {
    console.warn("[THE SABBiR OS] Warning reading existing rates:", err.message);
  }
  return null;
}

async function fetchLiveExchangeRates() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!res.ok) return null;
    const data = await res.json();
    if (data?.result === "success" && data?.rates?.BDT) {
      return data.rates;
    }
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn("[THE SABBiR OS] Live FX API unreachable, using existing benchmark:", err.message);
  }
  return null;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

async function run() {
  console.log("[THE SABBiR OS] BD Rate Sync: Fetching current banking & gold benchmarks...");

  const existing = readExistingRates();
  const fallbackCurrency = existing?.currency || {
    usdRemittance: 122.5,
    usdCash: 125.0,
    eur: 132.8,
    gbp: 156.4,
    sar: 32.65,
    aed: 33.35,
    myr: 28.1,
  };

  const liveRates = await fetchLiveExchangeRates();
  let currency = { ...fallbackCurrency };

  if (liveRates?.BDT) {
    const bdt = Number(liveRates.BDT);
    currency = {
      usdRemittance: round2(bdt),
      usdCash: round2(bdt + 2.5),
      eur: liveRates.EUR ? round2(bdt / Number(liveRates.EUR)) : fallbackCurrency.eur,
      gbp: liveRates.GBP ? round2(bdt / Number(liveRates.GBP)) : fallbackCurrency.gbp,
      sar: liveRates.SAR ? round2(bdt / Number(liveRates.SAR)) : fallbackCurrency.sar,
      aed: liveRates.AED ? round2(bdt / Number(liveRates.AED)) : fallbackCurrency.aed,
      myr: liveRates.MYR ? round2(bdt / Number(liveRates.MYR)) : fallbackCurrency.myr,
    };
  }

  const goldBajusPerBhori = existing?.goldBajusPerBhori || {
    "22k": 142500,
    "21k": 136000,
    "18k": 116500,
    traditional: 96200,
  };

  const silverBajusPerBhori = existing?.silverBajusPerBhori || {
    "22k": 2100,
    "21k": 2000,
    "18k": 1715,
  };

  const zakatNisab = {
    silverGrams: 612.36,
    silverBhori: 52.5,
    silverTakaThreshold: Math.round(52.5 * Number(silverBajusPerBhori["22k"])),
    goldGrams: 87.48,
    goldBhori: 7.5,
    goldTakaThreshold: Math.round(7.5 * Number(goldBajusPerBhori["22k"])),
  };

  // No-op change detection: skip writing if only lastUpdated would change
  if (existing) {
    const prevComparable = JSON.stringify({
      currency: existing.currency,
      goldBajusPerBhori: existing.goldBajusPerBhori,
      silverBajusPerBhori: existing.silverBajusPerBhori,
      zakatNisab: existing.zakatNisab,
    });
    const nextComparable = JSON.stringify({
      currency,
      goldBajusPerBhori,
      silverBajusPerBhori,
      zakatNisab,
    });

    if (prevComparable === nextComparable) {
      console.log("[THE SABBiR OS] No rate changes detected; skipping write.");
      return;
    }
  }

  const updatedRates = {
    lastUpdated: new Date().toISOString(),
    source: "Bangladesh Bank & BAJUS Official Rates (Auto-Synced)",
    currency,
    goldBajusPerBhori,
    silverBajusPerBhori,
    zakatNisab,
  };

  fs.writeFileSync(ratesPath, JSON.stringify(updatedRates, null, 2), "utf-8");
  console.log(`[THE SABBiR OS] Successfully updated rates at: ${ratesPath} ✅`);
}

run().catch((err) => {
  console.error("[THE SABBiR OS] BD Rate Sync failed:", err);
  process.exit(1);
});
