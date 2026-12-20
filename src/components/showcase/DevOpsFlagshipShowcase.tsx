"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  GitBranch,
  Layers,
  ShieldCheck,
  Tag,
  Terminal,
  X,
  ZoomIn,
} from "lucide-react";
import { DEVOPS_FLAGSHIP } from "@/data/devops-flagship";
import { sound } from "@/lib/sound";
import { cn } from "@/lib/utils";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export interface DevOpsFlagshipShowcaseProps {
  variant?: "compact" | "full";
  showChallenges?: boolean;
  className?: string;
}

export function DevOpsFlagshipShowcase({
  variant = "full",
  showChallenges = variant === "full",
  className,
}: DevOpsFlagshipShowcaseProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const [openChallengeId, setOpenChallengeId] = useState<string | null>("trivy-cve");
  const [showDeliverables, setShowDeliverables] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const zoomTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomOpen(false);
        zoomTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomOpen]);

  const activeStage = DEVOPS_FLAGSHIP.pipelineStages[activeStageIdx];
  const activeShot = DEVOPS_FLAGSHIP.screenshots[activeShotIdx];
  const isCompact = variant === "compact";

  return (
    <section
      aria-label="Production DevOps Blueprint Flagship Showcase"
      className={cn(
        "rounded-3xl bg-surface/80 backdrop-blur-md border border-line p-5 sm:p-7 shadow-lg space-y-6",
        className
      )}
    >
      {/* Header Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-line pb-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/30">
              <Layers className="w-3.5 h-3.5" />
              Featured Cloud &amp; DevOps Flagship
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-ok/15 text-ok border border-ok/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              CI Green · {DEVOPS_FLAGSHIP.releaseTag}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-ink">
            {DEVOPS_FLAGSHIP.title}{" "}
            <span className="text-base sm:text-lg font-mono font-bold text-primary">
              ({DEVOPS_FLAGSHIP.releaseTag})
            </span>
          </h3>
          <p className="text-sm text-ink-2 max-w-3xl leading-relaxed">
            {DEVOPS_FLAGSHIP.subtitle}
          </p>

          {!isCompact && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {DEVOPS_FLAGSHIP.badges.slice(1).map((badge) => (
                <span
                  key={badge}
                  className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-muted/60 text-ink-2 border border-line"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Direct Action CTA Row */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={DEVOPS_FLAGSHIP.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-surface border border-line hover:border-primary/50 text-ink transition-colors"
          >
            <GitBranch className="w-3.5 h-3.5 text-primary" />
            <span>View GitHub Repo</span>
            <ExternalLink className="w-3 h-3 text-ink-3" />
          </a>

          <a
            href={DEVOPS_FLAGSHIP.links.release}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-surface border border-line hover:border-primary/50 text-ink transition-colors"
          >
            <Tag className="w-3.5 h-3.5 text-primary" />
            <span>Release {DEVOPS_FLAGSHIP.releaseTag}</span>
          </a>

          <a
            href={DEVOPS_FLAGSHIP.links.ciRun}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-ok/10 border border-ok/30 hover:bg-ok/20 text-ok transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Live CI Proof</span>
          </a>

          <Link
            href={DEVOPS_FLAGSHIP.links.caseStudy}
            onClick={() => sound.navigate()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-primary hover:bg-primary/90 text-on-primary transition-colors shadow-sm"
          >
            <span>Read Full Case Study</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Interactive 5-Stage Mini Pipeline Flow */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-ink-3">
          <span className="inline-flex items-center gap-1.5 uppercase tracking-wider font-semibold">
            <Terminal className="w-3.5 h-3.5 text-primary" />
            Interactive Delivery Pipeline (Click or hover stage to inspect)
          </span>
          <span className="hidden sm:inline">5 Verified Stages</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {DEVOPS_FLAGSHIP.pipelineStages.map((stage, idx) => {
            const active = idx === activeStageIdx;
            return (
              <motion.button
                key={stage.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                onClick={() => {
                  sound.click();
                  setActiveStageIdx(idx);
                }}
                onMouseEnter={() => setActiveStageIdx(idx)}
                aria-pressed={active}
                className={cn(
                  "text-left p-3 rounded-2xl border transition-colors flex flex-col gap-1",
                  active
                    ? "bg-[#0F172A] text-white border-primary shadow-md"
                    : "bg-surface/60 hover:bg-muted/60 text-ink border-line"
                )}
              >
                <span
                  className={cn(
                    "text-[10px] font-mono font-bold",
                    active ? "text-primary" : "text-ink-3"
                  )}
                >
                  STAGE {stage.step}
                </span>
                <span className="text-xs font-bold leading-snug">{stage.title}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Compact Pipeline Readout Bar with Smooth Transition */}
        <div className="rounded-2xl bg-[#0F172A] text-slate-100 border border-slate-800 px-4 py-3 overflow-hidden">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: SMOOTH_EASE }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-2.5"
          >
            <div className="text-xs">
              <span className="font-mono font-bold text-primary mr-2">
                [{activeStage.step}] {activeStage.title}:
              </span>
              <span className="text-slate-300">{activeStage.summary}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeStage.deliverables.map((item) => (
                <span
                  key={item}
                  className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-800/90 text-emerald-300 border border-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* 6 Verified KPI Stat Pills */}
      <div
        className={cn(
          "grid gap-3",
          isCompact
            ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {DEVOPS_FLAGSHIP.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl bg-surface/80 backdrop-blur-md border border-line p-3.5 flex flex-col justify-between gap-1 hover:border-primary/40 transition-colors"
          >
            <div className="text-sm font-black tracking-tight text-primary">
              {kpi.label}
            </div>
            <p className="text-[11px] text-ink-2 leading-relaxed">{kpi.detail}</p>
          </div>
        ))}
      </div>

      {/* Full Variant: Tabbed Real Grafana Screenshot Preview + Challenges Accordion */}
      {!isCompact && (
        <div className="space-y-6 pt-2">
          {/* Grafana Screenshot Tabs */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Real Grafana telemetry screenshots"
              >
                {DEVOPS_FLAGSHIP.screenshots.map((shot, idx) => {
                  const selected = idx === activeShotIdx;
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        sound.swipe();
                        setActiveShotIdx(idx);
                      }}
                      className={cn(
                        "px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors",
                        selected
                          ? "bg-[#0F172A] text-white border-primary"
                          : "bg-surface/70 text-ink-2 border-line hover:text-ink"
                      )}
                    >
                      {shot.tabLabel}
                    </button>
                  );
                })}
              </div>

              <button
                ref={zoomTriggerRef}
                type="button"
                onClick={() => {
                  sound.modalOpen();
                  setZoomOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border border-line bg-surface hover:border-primary/50 text-ink self-start sm:self-auto transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5 text-primary" />
                <span>Click to Zoom</span>
              </button>
            </div>

            <div className="rounded-2xl border border-line bg-[#0F172A] overflow-hidden shadow-md">
              <motion.div
                key={activeShot.id}
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              >
                  <button
                    type="button"
                    onClick={() => {
                      sound.modalOpen();
                      setZoomOpen(true);
                    }}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label={`Zoom ${activeShot.title}`}
                  >
                    <Image
                      src={activeShot.src}
                      alt={activeShot.title}
                      width={activeShot.width}
                      height={activeShot.height}
                      unoptimized
                      className="w-full h-auto max-h-[460px] object-contain mx-auto bg-[#0B1120]"
                    />
                  </button>
                  <div className="px-4 py-2.5 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-300">
                    <span>{activeShot.caption}</span>
                    <span className="font-mono text-[11px] text-emerald-400">
                      Grafana :3000 · Captured from Live Stack
                    </span>
                  </div>
              </motion.div>
            </div>
          </div>

          {/* Expandable Engineering Challenges Solved & 7+5 Deliverables */}
          {showChallenges && (
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-ink-3">
                Real Engineering Challenges Solved &amp; Verified Deliverables
              </h4>

              <div className="space-y-2">
                {DEVOPS_FLAGSHIP.challenges.map((ch) => {
                  const isOpen = openChallengeId === ch.id;
                  return (
                    <div
                      key={ch.id}
                      className="rounded-2xl border border-line bg-surface/60 overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => {
                          sound.click();
                          setOpenChallengeId(isOpen ? null : ch.id);
                        }}
                        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-bold text-ink hover:bg-muted/40 transition-colors"
                      >
                        <span>{ch.title}</span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 text-ink-3 shrink-0 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-3.5 pt-1 text-xs space-y-1.5 border-t border-line/60 text-ink-2">
                              <p>
                                <strong className="text-ink">Symptom:</strong> {ch.symptom}
                              </p>
                              <p>
                                <strong className="text-ink">Resolution:</strong> {ch.resolution}
                              </p>
                              <p className="text-ok font-semibold">
                                ✓ {ch.verifiedProof}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                <div className="rounded-2xl border border-line bg-surface/60 overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={showDeliverables}
                    onClick={() => {
                      sound.click();
                      setShowDeliverables((prev) => !prev);
                    }}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-bold text-ink hover:bg-muted/40 transition-colors"
                  >
                    <span>7 Core Steps + 5 Production Bonuses Summary (PR #1 &amp; PR #2)</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-ink-3 shrink-0 transition-transform duration-200",
                        showDeliverables && "rotate-180"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {showDeliverables && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-3.5 pt-1 text-xs space-y-2 border-t border-line/60 text-ink-2">
                          {DEVOPS_FLAGSHIP.deliverablesSummary.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                          <div className="flex flex-wrap gap-3 pt-1 font-mono">
                            <a
                              href={DEVOPS_FLAGSHIP.links.pr1}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline"
                            >
                              PR #1 (Core + CVE Patch) ↗
                            </a>
                            <a
                              href={DEVOPS_FLAGSHIP.links.pr2}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline"
                            >
                              PR #2 (5 Bonuses + Helm/Cosign/Ansible) ↗
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Lightbox Portal with Smooth Fade/Scale */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {zoomOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={activeShot.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                onClick={() => {
                  setZoomOpen(false);
                  zoomTriggerRef.current?.focus();
                }}
                className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-5xl w-full rounded-2xl bg-[#0F172A] border border-slate-700 overflow-hidden shadow-2xl"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 text-white">
                    <span className="text-xs sm:text-sm font-bold">{activeShot.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setZoomOpen(false);
                        zoomTriggerRef.current?.focus();
                      }}
                      aria-label="Close zoomed screenshot"
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3 bg-[#0B1120]">
                    <Image
                      src={activeShot.src}
                      alt={activeShot.title}
                      width={activeShot.width}
                      height={activeShot.height}
                      unoptimized
                      className="w-full h-auto max-h-[78vh] object-contain mx-auto"
                    />
                  </div>
                  <div className="px-4 py-2.5 border-t border-slate-800 text-xs text-slate-300">
                    {activeShot.caption}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
