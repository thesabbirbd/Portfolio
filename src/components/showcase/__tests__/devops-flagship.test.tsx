import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { DevOpsFlagshipShowcase } from "../DevOpsFlagshipShowcase";
import { ResumeInterface } from "@/components/resume/ResumeInterface";
import { DEVOPS_FLAGSHIP } from "@/data/devops-flagship";

afterEach(() => {
  cleanup();
});

describe("Production DevOps Blueprint v1.0.0 Flagship Showcase", () => {
  it("renders all 6 verified KPI pills, 5 pipeline stages, and verified GitHub/CI links", () => {
    render(<DevOpsFlagshipShowcase variant="full" />);

    for (const kpi of DEVOPS_FLAGSHIP.kpis) {
      expect(screen.getByText(kpi.label)).toBeTruthy();
    }

    for (const stage of DEVOPS_FLAGSHIP.pipelineStages) {
      expect(screen.getByText(stage.title)).toBeTruthy();
    }

    const repoLink = screen.getByRole("link", { name: /View GitHub Repo/i });
    expect(repoLink.getAttribute("href")).toBe(DEVOPS_FLAGSHIP.links.repo);

    const releaseLink = screen.getByRole("link", { name: /Release v1\.0\.0/i });
    expect(releaseLink.getAttribute("href")).toBe(DEVOPS_FLAGSHIP.links.release);

    const ciLink = screen.getByRole("link", { name: /Live CI Proof/i });
    expect(ciLink.getAttribute("href")).toBe(DEVOPS_FLAGSHIP.links.ciRun);
  });

  it("switches pipeline stage readout, screenshot tabs, and opens/closes zoom lightbox", async () => {
    render(<DevOpsFlagshipShowcase variant="full" />);

    const stageBtn = screen.getByRole("button", { name: /STAGE 03/i });
    fireEvent.click(stageBtn);
    expect(screen.getByText(/Reproducible multi-architecture builds with verifiable provenance/i)).toBeTruthy();

    const cadvisorTab = screen.getByRole("tab", { name: /cAdvisor Containers/i });
    fireEvent.click(cadvisorTab);
    expect(cadvisorTab.getAttribute("aria-selected")).toBe("true");

    const zoomBtn = screen.getByRole("button", { name: /Click to Zoom/i });
    fireEvent.click(zoomBtn);
    expect(screen.getByRole("dialog")).toBeTruthy();

    const closeBtn = screen.getByRole("button", { name: /Close zoomed screenshot/i });
    fireEvent.click(closeBtn);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("renders compact variant cleanly on Home without image clutter", () => {
    render(<DevOpsFlagshipShowcase variant="compact" />);
    expect(screen.getByText(/Production DevOps Blueprint/i)).toBeTruthy();
    expect(screen.queryByRole("tablist")).toBeNull();
  });
});

describe("ResumeInterface DevOps Upgrade & References", () => {
  it("renders the 5 DevOps ATS skill groups, featured blueprint project, and both references", () => {
    render(<ResumeInterface />);

    expect(screen.getByText(/Cloud & Infrastructure as Code:/i)).toBeTruthy();
    expect(screen.getByText(/Containers & Orchestration:/i)).toBeTruthy();
    expect(screen.getByText(/CI\/CD & DevSecOps:/i)).toBeTruthy();
    expect(screen.getByText(/Observability & SRE:/i)).toBeTruthy();
    expect(screen.getByText(/Backend, Scripting & Linux:/i)).toBeTruthy();

    expect(screen.getByText(/github\.com\/thesabbirbd\/production-devops-blueprint/i)).toBeTruthy();

    // Professional & Academic References
    expect(screen.getByText("Sabbir Ahmed Shawon")).toBeTruthy();
    expect(screen.getByText("Founder and CEO of Aiyaar")).toBeTruthy();
    expect(screen.getByText("sabbirshaawon@gmail.com")).toBeTruthy();

    expect(screen.getByText("Sushanta Roy Chowdhary")).toBeTruthy();
    expect(screen.getByText("Associate Professor (Management), Rajshahi College")).toBeTruthy();
    expect(screen.getByText("sushantachowdhary75@gmail.com")).toBeTruthy();
  });
});
