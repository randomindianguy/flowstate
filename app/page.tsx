/**
 * Flowstate Growth Brief — Sidharth Sundaram, April 2026
 * Single-page artifact for the Summer 2026 Growth Intern application.
 *
 * Structure:
 *   - Scrubber (sticky top nav, scroll-progress fill, video-timeline motif)
 *   - Hero (mint band, editorial serif, italic-muted "between" callback)
 *   - Opening framing
 *   - 00:01 — The Gap (5-row audit)
 *   - 00:02 — The Buyer Guide (work sample, mint-tinted section)
 *   - Appendix — Competitive Integration Matrix
 *   - 00:03 — Three Months
 *   - Sources + sign-off
 */

"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Mail, ExternalLink } from "lucide-react";

const SECTIONS = [
  { id: "gap", label: "The Gap", code: "00:01" },
  { id: "buyer-guide", label: "Buyer Guide", code: "00:02" },
  { id: "appendix", label: "Appendix", code: null },
  { id: "three-months", label: "Three Months", code: "00:03" },
] as const;

export default function FlowstateBrief() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Scrubber />
      <Hero />
      <OpeningFraming />
      <SectionGap />
      <SectionBuyerGuide />
      <SectionAppendix />
      <SectionThreeMonths />
      <Sources />
      <SignOff />
    </div>
  );
}

/* ============================================================
   SCRUBBER — sticky top, scroll-progress fill, video-timeline motif
   ============================================================ */

function Scrubber() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("hero");

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const docH =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(100, (top / docH) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...SECTIONS.map((s) => s.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[var(--bg)]/92 backdrop-blur-md border-b border-[var(--border)]">
      <div className="mx-auto max-w-[1120px] px-6 h-14 flex items-center justify-between gap-6">
        <a
          href="#hero"
          className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--fg)] transition whitespace-nowrap"
        >
          <span className="text-[var(--fg)]">Flowstate</span>
          <span className="mx-2">·</span>
          Growth Brief
          <span className="mx-2 hidden sm:inline">·</span>
          <span className="hidden sm:inline">Sid Sundaram</span>
        </a>
        <nav className="hidden md:flex items-center gap-5">
          {SECTIONS.map((s) => (
            <ScrubItem
              key={s.id}
              href={`#${s.id}`}
              code={s.code}
              label={s.label}
              isActive={active === s.id}
            />
          ))}
        </nav>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-[var(--border)]">
        <div
          className="h-full bg-[var(--mint-deep)]"
          style={{
            width: `${progress}%`,
            transition: "width 80ms linear",
          }}
        />
      </div>
    </header>
  );
}

function ScrubItem({
  href,
  code,
  label,
  isActive,
}: {
  href: string;
  code: string | null;
  label: string;
  isActive: boolean;
}) {
  return (
    <a
      href={href}
      className={`relative font-mono text-[10.5px] uppercase tracking-[0.12em] transition ${
        isActive ? "text-[var(--fg)]" : "text-[var(--muted)] hover:text-[var(--fg)]"
      }`}
    >
      {code && (
        <span className="text-[var(--muted-faint)] mr-1.5">{code}</span>
      )}
      {label}
      <span
        className={`absolute -bottom-[18px] left-0 right-0 h-[2px] transition ${
          isActive ? "bg-[var(--fg)]" : "bg-transparent"
        }`}
      />
    </a>
  );
}

/* ============================================================
   HERO
   ============================================================ */

function Hero() {
  return (
    <section
      id="hero"
      className="pt-14 bg-[var(--mint)] border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-[920px] px-8 pt-20 pb-24 md:pt-28 md:pb-32 text-center">
        <p className="section-marker mb-8">
          A work sample · not a cover letter
        </p>
        <h1 className="font-serif text-[44px] md:text-[68px] leading-[1.04] tracking-tight font-medium text-[var(--fg)]">
          Closing the gap{" "}
          <span className="italic-muted">between</span>
          <br className="hidden sm:block" />{" "}
          pitch and site.
        </h1>
        <p className="mt-10 text-[16px] md:text-[17px] leading-[1.6] text-[var(--fg-soft)] max-w-[620px] mx-auto">
          A five-row diagnostic between Sahil Shah&apos;s public pitch
          and flowstatehq.com. One buyer guide, built end-to-end. The first
          three months. Public signal only — no insider access claimed.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#gap"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-[13px] font-medium hover:opacity-90 transition"
          >
            Read the brief
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
          <a
            href="#sources"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[var(--border-strong)] text-[13px] text-[var(--fg)] hover:bg-[var(--hover)] transition"
          >
            Sources
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <p className="mt-12 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
          Sidharth Sundaram <span className="mx-2 text-[var(--muted-faint)]">·</span>
          For Flowstate AI <span className="mx-2 text-[var(--muted-faint)]">·</span>
          April 2026
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   OPENING FRAMING
   ============================================================ */

function OpeningFraming() {
  return (
    <section className="bg-[var(--bg)]">
      <div className="mx-auto max-w-[760px] px-8 py-20 md:py-28">
        <p className="text-[18px] md:text-[19px] leading-[1.65] text-[var(--fg-soft)]">
          Across NAB 2026, the SVG Sponsor Spotlight, and the CMU Forge-to-Field
          pitch where Mark Cuban{" "}
          <span className="font-serif italic">
            &ldquo;instantly understood the potential for Flowstate beyond media
            and beyond enterprise workflows,&rdquo;
          </span>{" "}
          Sahil is closing rooms with a four-job sports thesis, a branded
          product term ({" "}
          <span className="font-serif italic">AI Watchers</span>), and a
          founder-origin story — none of which currently live on
          flowstatehq.com.
        </p>
        <p className="mt-6 text-[18px] md:text-[19px] leading-[1.65] text-[var(--fg-soft)]">
          The website carries the surface area of a six-person company
          sustaining a sponsor-and-pitch tempo with a single growth hire. Which
          is exactly what Flowstate is. The Summer 2026 lever is to scale
          Sahil&apos;s already-tested in-room pitch into owned content buyers
          can read at 2 AM.
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   00:01 — THE GAP
   ============================================================ */

function SectionGap() {
  return (
    <section
      id="gap"
      className="bg-[var(--bg)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-[1080px] px-8 py-20 md:py-28">
        <div className="flex items-baseline gap-4 mb-2">
          <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--muted-faint)]">
            00:01
          </span>
          <span className="section-marker">The Gap</span>
        </div>
        <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.1] tracking-tight font-medium text-[var(--fg)] max-w-[820px]">
          Where Sahil pitches it,{" "}
          <span className="italic-muted">vs.</span> what flowstatehq.com
          carries.
        </h2>
        <p className="mt-6 text-[15.5px] leading-[1.65] text-[var(--muted)] max-w-[680px]">
          Five rows. Every quote verifiable, every comparison sourced. The
          rows are ordered by how cheaply each gap closes.
        </p>

        <div className="mt-14 space-y-10">
          <GapRow
            n="01"
            venue="Forge-to-Field pitch · NFL Draft Week · CMU Robotics Innovation Center · April 2026"
            quote='Flowstate is "agentic infrastructure for sports through AI Watchers that analyze multi-camera video and generate structured context for highlights, coaching analysis, sponsorship measurement and sportsbook content."'
            sourceLabel="CMU news, April 2026"
            sourceHref="https://www.cmu.edu/news/stories/archives/2026/april/sports-tech-featured-in-high-stakes-draft-week-ai-showdown"
            site="The sports use-case page covers live highlights only. Coaching analysis, sponsorship measurement, and sportsbook content — three of his four named jobs — are entirely absent from the site."
            siteHref="https://www.flowstatehq.com/use-cases/live-sports-highlights"
          />
          <GapRow
            n="02"
            venue="LinkedIn post following the Mark Cuban pitch"
            quote='"It was a delight to share the Flowstate vision with Mark and see it resonate with him. He instantly understood the potential for Flowstate beyond media and beyond enterprise workflows."'
            sourceLabel="Sahil Shah · LinkedIn"
            sourceHref="https://www.linkedin.com/in/sahilbshah"
            site='Site mission ends at "trusted, queryable infrastructure for modern enterprises" — the exact ceiling Sahil himself flags as too narrow. The "beyond enterprise" thesis Cuban responded to has no footprint on the site.'
            siteHref="https://www.flowstatehq.com/about"
          />
          <GapRow
            n="03"
            venue="CMU coverage · founder origin story"
            quote='"Sports and computer vision were always the two worlds I wanted to bring together." College team captain, remote-India campus, no coach — "the people closest to the action are often overloaded, and when that happens, performance suffers."'
            sourceLabel="CMU news, April 2026"
            sourceHref="https://www.cmu.edu/news/stories/archives/2026/april/sports-tech-featured-in-high-stakes-draft-week-ai-showdown"
            site={`About page reads: "~15 years experience in video AI/computer vision; nearly a decade at Waymo and Apple." The sports-origin story that gives the company its emotional differentiation in front of sports buyers is missing.`}
            siteHref="https://www.flowstatehq.com/about"
          />
          <GapRow
            n="04"
            venue="NAB 2026 · LinkedIn post"
            quote='"the conversation that matters most to us is the one just beyond the hype — moving from prototypes to production… real workflows that reduce manual scrubbing"'
            sourceLabel="Sahil Shah · LinkedIn (April 2026)"
            sourceHref="https://www.linkedin.com/in/sahilbshah"
            site={`Use-case pages assert "real-time" and "automate" but never anchor to a named production-grade customer or a quantified time-to-air. The "prototypes to production" frame Sahil used to differentiate from category hype lives only in his posts.`}
            siteHref="https://www.flowstatehq.com/"
          />
          <GapRow
            n="05"
            venue="Forge-to-Field pitch · product naming"
            quote='"AI Watchers" — branded category term Sahil uses for multi-camera analysis'
            sourceLabel="CMU news, April 2026"
            sourceHref="https://www.cmu.edu/news/stories/archives/2026/april/sports-tech-featured-in-high-stakes-draft-week-ai-showdown"
            site={`Site copy uses generic "AI agents that watch videos." The branded product term used at the highest-stakes 2026 pitch event of the year appears nowhere on the marketing surface — a one-line fix that compounds with every future PR mention.`}
            siteHref="https://www.flowstatehq.com/"
          />
        </div>

        <CharitableNote />
      </div>
    </section>
  );
}

function GapRow({
  n,
  venue,
  quote,
  sourceLabel,
  sourceHref,
  site,
  siteHref,
}: {
  n: string;
  venue: string;
  quote: string;
  sourceLabel: string;
  sourceHref: string;
  site: string;
  siteHref: string;
}) {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-[80px_1fr_1fr] gap-x-8 gap-y-4">
      <div>
        <span className="font-mono text-[42px] leading-none text-[var(--muted-faint)]">
          {n}
        </span>
      </div>

      <div className="space-y-3">
        <p className="section-marker">{venue}</p>
        <blockquote className="font-serif text-[19px] md:text-[21px] leading-[1.4] text-[var(--fg)] tracking-[-0.005em]">
          {quote}
        </blockquote>
        <a
          href={sourceHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[12px] text-[var(--muted)] hover:text-[var(--fg)] transition font-mono uppercase tracking-[0.08em]"
        >
          {sourceLabel}
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

      <div className="space-y-3 lg:border-l lg:border-[var(--border)] lg:pl-8">
        <p className="section-marker">flowstatehq.com</p>
        <p className="text-[15px] leading-[1.65] text-[var(--fg-soft)]">
          {site}
        </p>
        <a
          href={siteHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[12px] text-[var(--muted)] hover:text-[var(--fg)] transition font-mono uppercase tracking-[0.08em]"
        >
          Open page
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </article>
  );
}

function CharitableNote() {
  return (
    <div className="mt-20 max-w-[820px] border-l-2 border-[var(--mint-deep)] pl-6 md:pl-8">
      <p className="section-marker mb-3">Why the gap exists, charitably</p>
      <p className="text-[16px] md:text-[17px] leading-[1.65] text-[var(--fg-soft)]">
        Flowstate&apos;s growth function is one person — Aryan Pareek — running
        content, collateral, and research against a CEO sustaining a
        NAB / SVG / CMU sponsor-and-pitch tempo. Single-threaded growth is the
        predictable bottleneck at this stage. Closing the gap is the literal
        job description for a Summer 2026 intern.
      </p>
    </div>
  );
}

/* ============================================================
   00:02 — BUYER GUIDE (the work sample)
   ============================================================ */

function SectionBuyerGuide() {
  return (
    <section
      id="buyer-guide"
      className="bg-[var(--surface-tint)] border-y border-[var(--border)]"
    >
      <div className="mx-auto max-w-[1080px] px-8 py-20 md:py-28">
        <div className="flex items-baseline gap-4 mb-2">
          <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--muted-faint)]">
            00:02
          </span>
          <span className="section-marker">The Buyer Guide</span>
        </div>
        <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.1] tracking-tight font-medium text-[var(--fg)] max-w-[820px]">
          One piece of closing the gap,{" "}
          <span className="italic-muted">built.</span>
        </h2>
        <p className="mt-6 text-[15.5px] leading-[1.65] text-[var(--muted)] max-w-[680px]">
          A vendor-neutral buyer guide for the live-sports producer Sahil
          pitches to in person. ~1,000 words. Cites Flowstate, Twelve Labs,
          Veritone, Google, and AWS by name — because that&apos;s how it earns
          inbound when published.
        </p>

        {/* Article frame */}
        <div className="mt-14 mx-auto max-w-[760px] bg-white rounded-2xl border border-[var(--border)] overflow-hidden shadow-[0_2px_24px_-12px_rgba(0,0,0,0.08)]">
          <div className="px-8 md:px-12 py-12 md:py-16 space-y-12">
            <BuyerGuideHeader />
            <WhyThisGuide />
            <FourJobs />
            <FiveDimensions />
          </div>
        </div>
      </div>
    </section>
  );
}

function BuyerGuideHeader() {
  return (
    <header className="text-center pb-8 border-b border-[var(--border)]">
      <p className="section-marker mb-4">Live Sports Production · 2026</p>
      <h3 className="font-serif text-[30px] md:text-[36px] leading-[1.1] tracking-tight font-medium text-[var(--fg)]">
        AI Video Intelligence for Live Sports
      </h3>
      <p className="mt-3 text-[14px] text-[var(--muted)] max-w-[520px] mx-auto">
        An operator&apos;s buying guide — four jobs, five grading dimensions,
        and a three-week evaluation playbook.
      </p>
    </header>
  );
}

function WhyThisGuide() {
  return (
    <div>
      <h4 className="font-serif text-[20px] font-medium text-[var(--fg)] mb-4">
        Why this guide exists
      </h4>
      <p className="text-[15.5px] leading-[1.7] text-[var(--fg-soft)]">
        Live sports is one of the highest-volume video workflows on the planet,
        and almost none of the footage is searchable by default. The AI video
        intelligence category — Twelve Labs, Flowstate, Veritone, and the cloud
        hyperscalers — is young enough that buyers who know what to grade get
        materially better outcomes than buyers who follow vendor pitches. This
        guide is for the head of live production, broadcast ops, or content
        ops at a league, team, RSN, or streamer running an evaluation in the
        next 90 days.
      </p>
    </div>
  );
}

function FourJobs() {
  return (
    <div>
      <h4 className="font-serif text-[22px] font-medium text-[var(--fg)] mb-4">
        The four jobs AI does in live sports
      </h4>
      <p className="text-[15.5px] leading-[1.7] text-[var(--fg-soft)] mb-8">
        The category is wider than &ldquo;highlights.&rdquo; Sahil Shah of
        Flowstate framed the buyer-side surface most cleanly at the{" "}
        <a
          href="https://www.cmu.edu/news/stories/archives/2026/april/sports-tech-featured-in-high-stakes-draft-week-ai-showdown"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[var(--mint-deep)] decoration-2 underline-offset-4 hover:decoration-[var(--fg)] transition"
        >
          2026 CMU Forge-to-Field pitch
        </a>
        : AI Watchers analyze multi-camera video and generate structured
        context for{" "}
        <span className="italic">
          highlights, coaching analysis, sponsorship measurement, and sportsbook
          content.
        </span>{" "}
        That taxonomy maps to four distinct buyer functions, each with its own
        success metric.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <JobCard
          n="1"
          title="Highlights"
          desc="Short-form clip generation from live or recorded broadcasts, formatted for social, FAST channels, or owned distribution."
          metric="Time-from-event-to-publish (sub-90 seconds is the bar)"
          buyer="Director of Social / Director of Content"
        />
        <JobCard
          n="2"
          title="Coaching analysis"
          desc="Multi-angle clip generation, play tagging, and performance metadata that flows into a coaching workflow (Hudl, Catapult, Sportscode)."
          metric="% of plays auto-tagged correctly + ergonomic export"
          buyer="Head of Performance / Director of Player Development"
        />
        <JobCard
          n="3"
          title="Sponsorship measurement"
          desc="Logo exposure, on-screen duration, and contextual brand-placement valuation across the broadcast."
          metric="Independently-verifiable share-of-voice numbers"
          buyer="SVP Sponsorship / CRO"
        />
        <JobCard
          n="4"
          title="Sportsbook content"
          desc="Real-time betting-relevant moments — close calls, line movements, in-game probability shifts — packaged for sportsbook partners."
          metric="Latency + accuracy under disputed plays"
          buyer="VP Strategic Partnerships / Director of Sportsbook Integration"
        />
      </div>

      <p className="mt-8 text-[15.5px] leading-[1.7] text-[var(--fg-soft)]">
        A single vendor evaluation should ask:{" "}
        <span className="italic">
          which of these four jobs are we buying for, and which can the vendor
          actually do today vs. claim on the roadmap?
        </span>{" "}
        Most of the category does jobs 1 and 2 well. Jobs 3 and 4 are where
        vendor capability genuinely differentiates.
      </p>
    </div>
  );
}

function JobCard({
  n,
  title,
  desc,
  metric,
  buyer,
}: {
  n: string;
  title: string;
  desc: string;
  metric: string;
  buyer: string;
}) {
  return (
    <div className="border border-[var(--border)] rounded-xl p-5 bg-[var(--bg)]">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-mono text-[11px] text-[var(--muted)]">
          Job {n}
        </span>
      </div>
      <h5 className="font-serif text-[20px] font-medium text-[var(--fg)] mb-2 tracking-tight">
        {title}
      </h5>
      <p className="text-[14px] leading-[1.55] text-[var(--fg-soft)] mb-4">
        {desc}
      </p>
      <div className="space-y-1.5 pt-3 border-t border-[var(--border)] text-[12.5px]">
        <div className="flex gap-2">
          <span className="text-[var(--muted)] font-mono uppercase tracking-[0.06em] text-[10.5px] mt-[2px] w-[42px] flex-shrink-0">
            Metric
          </span>
          <span className="text-[var(--fg-soft)]">{metric}</span>
        </div>
        <div className="flex gap-2">
          <span className="text-[var(--muted)] font-mono uppercase tracking-[0.06em] text-[10.5px] mt-[2px] w-[42px] flex-shrink-0">
            Buyer
          </span>
          <span className="text-[var(--fg-soft)]">{buyer}</span>
        </div>
      </div>
    </div>
  );
}

function FiveDimensions() {
  return (
    <div>
      <h4 className="font-serif text-[22px] font-medium text-[var(--fg)] mb-4">
        Five grading dimensions
      </h4>
      <p className="text-[15.5px] leading-[1.7] text-[var(--fg-soft)] mb-8">
        These are the questions to put to every vendor on the shortlist.
        Whoever shipped the slickest demo loses points on the dimensions
        buyers forget to ask.
      </p>

      <ol className="space-y-7">
        <DimItem
          n="1"
          title="Latency under live load"
          body="Sub-90 seconds on clean test footage tells you nothing. Demand a live-broadcast sample with realistic camera-feed bandwidth. Twelve Labs and Flowstate both position as real-time; Google Cloud Video Intelligence and AWS Rekognition are batch-oriented and will lose live evaluations on this dimension alone."
        />
        <DimItem
          n="2"
          title="Multi-camera fluency"
          body={
            <>
              A production truck pushes 8&ndash;30 cameras simultaneously.
              Single-feed analysis is a meaningfully smaller product than
              multi-camera structured context. Ask:{" "}
              <span className="italic">
                can your system maintain object and player identity across
                cameras?
              </span>{" "}
              This is where multi-camera-first framing (Flowstate&apos;s
              &ldquo;AI Watchers&rdquo; lands here) differs from single-stream
              tools that re-label per feed.
            </>
          }
        />
        <DimItem
          n="3"
          title="Schema portability"
          body="The metadata is the product. You will own this data for a decade. Ask for the JSON schema in the first meeting. Lock-in to a proprietary internal format is a slow-motion procurement loss. Map vendor output to your downstream MAM (Iconik, Tedial, Vidispine) and your scheduling/ad-ops stack before signing — not after."
        />
        <DimItem
          n="4"
          title="Workflow placement"
          body={
            <>
              AI video tools either ship as a standalone surface (their own UI
              + raw API) or inside the tools your editors already use (Adobe
              Premiere panel, Avid Media Composer plug-in, Iconik connector).
              Standalone wins for ad-hoc projects; embedded wins for daily
              production. As of April 2026, the cloud hyperscalers and Veritone
              are integrated into Iconik; Twelve Labs has shipped a Blackbird
              editor plug-in; Flowstate is API-only. Grade vendors on what they
              have <span className="italic">shipped</span> into partner
              marketplaces, not what&apos;s on the roadmap. (See the appendix.)
            </>
          }
        />
        <DimItem
          n="5"
          title="Custom taxonomy support"
          body={
            <>
              Sport-specific events ({" "}
              <span className="italic">
                a 50/50 ball in the box, a pick-and-pop pull-up
              </span>
              ) matter more than generic action labels. Demand the vendor build
              to <span className="italic">your</span> taxonomy in the pilot,
              not the other way around. If they push back, that&apos;s
              information.
            </>
          }
        />
      </ol>
    </div>
  );
}

function DimItem({
  n,
  title,
  body,
}: {
  n: string;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <li className="flex gap-5">
      <span className="font-mono text-[13px] text-[var(--muted)] pt-1 flex-shrink-0 w-6">
        0{n}
      </span>
      <div>
        <h5 className="font-serif text-[18px] font-medium text-[var(--fg)] mb-2 tracking-tight">
          {title}
        </h5>
        <p className="text-[15px] leading-[1.65] text-[var(--fg-soft)]">
          {body}
        </p>
      </div>
    </li>
  );
}

/* ============================================================
   APPENDIX — INTEGRATION MATRIX
   ============================================================ */

function SectionAppendix() {
  return (
    <section
      id="appendix"
      className="bg-[var(--bg)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-[1080px] px-8 py-20 md:py-28">
        <div className="flex items-baseline gap-4 mb-2">
          <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--muted-faint)]">
            Appendix
          </span>
          <span className="section-marker">Integration Matrix</span>
        </div>
        <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.1] tracking-tight font-medium text-[var(--fg)] max-w-[820px]">
          Where does each vendor{" "}
          <span className="italic-muted">live</span> in the buyer&apos;s stack?
        </h2>
        <p className="mt-6 text-[15.5px] leading-[1.65] text-[var(--muted)] max-w-[680px]">
          Pure evidence, no opinion. Verified April 2026 against Iconik&apos;s
          live integrations page (not just press releases),{" "}
          <span className="font-mono">site:marketplace.avid.com</span>{" "}
          searches, and Adobe Exchange listings.
        </p>

        <div className="mt-12 overflow-x-auto -mx-4 md:mx-0">
          <table className="w-full text-[13px] min-w-[760px] border-separate border-spacing-0">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] border-b border-[var(--border-strong)] sticky left-0 bg-[var(--bg)]">
                  Vendor
                </th>
                <Th>
                  <a
                    href="https://www.iconik.io/partners"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--fg)] transition"
                  >
                    Iconik (MAM)
                  </a>
                </Th>
                <Th>Adobe Premiere panel</Th>
                <Th>Avid Marketplace</Th>
                <Th>
                  <a
                    href="https://www.backblaze.com/blog/ai-video-understanding-in-your-apps-with-twelve-labs-and-backblaze/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--fg)] transition"
                  >
                    Blackbird editor
                  </a>
                </Th>
                <Th>AWS MediaConvert</Th>
                <Th>Direct API</Th>
              </tr>
            </thead>
            <tbody>
              <Row
                vendor="Twelve Labs"
                cells={[
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "—" },
                  {
                    mark: "✓",
                    note: "Plug-in",
                    href: "https://www.backblaze.com/blog/ai-video-understanding-in-your-apps-with-twelve-labs-and-backblaze/",
                  },
                  { mark: "—" },
                  { mark: "✓" },
                ]}
              />
              <Row
                vendor="Veritone"
                cells={[
                  {
                    mark: "✓",
                    note: "AI integration",
                    href: "https://www.iconik.io/integrations",
                  },
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "✓" },
                  { mark: "✓" },
                ]}
              />
              <Row
                vendor="Flowstate"
                highlight
                cells={[
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "✓" },
                ]}
              />
              <Row
                vendor="Google Cloud Video Intelligence"
                cells={[
                  {
                    mark: "✓",
                    note: "AI integration",
                    href: "https://www.iconik.io/integrations",
                  },
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "✓" },
                  { mark: "✓" },
                ]}
              />
              <Row
                vendor="AWS Rekognition"
                cells={[
                  {
                    mark: "✓",
                    note: "AI integration",
                    href: "https://www.iconik.io/integrations",
                  },
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "—" },
                  { mark: "✓", note: "native" },
                  { mark: "✓" },
                ]}
              />
            </tbody>
          </table>
        </div>

        <p className="mt-8 text-[13px] leading-[1.7] text-[var(--muted)] max-w-[820px]">
          Reading the row that matters: when an enterprise buyer asks{" "}
          <span className="italic">where does this live in our stack,</span>{" "}
          the cloud hyperscalers and Veritone are well-integrated. The
          AI-native upstarts — Flowstate and Twelve Labs — are both still
          working on it. Twelve Labs is one move ahead with the Blackbird
          editor plug-in; Flowstate today is{" "}
          <span className="font-mono">Direct API</span> only. That&apos;s a
          story to set on Aryan&apos;s growth roadmap, not a product critique —
          model quality has cleared the bar; placement inside Iconik / Premiere
          / Avid is the next quarter&apos;s wedge, and the race is open.
        </p>
      </div>
    </section>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="text-left py-3 px-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] border-b border-[var(--border-strong)] font-normal">
      {children}
    </th>
  );
}

type Cell = { mark: string; note?: string; href?: string };

function Row({
  vendor,
  cells,
  highlight,
}: {
  vendor: string;
  cells: Cell[];
  highlight?: boolean;
}) {
  return (
    <tr
      className={`${
        highlight ? "bg-[var(--mint)]" : "hover:bg-[var(--hover)]"
      } transition`}
    >
      <td
        className={`py-4 px-4 font-medium text-[14px] border-b border-[var(--border)] sticky left-0 ${
          highlight ? "bg-[var(--mint)]" : "bg-[var(--bg)]"
        }`}
      >
        {vendor}
      </td>
      {cells.map((c, i) => (
        <td
          key={i}
          className="py-4 px-4 border-b border-[var(--border)] text-[13.5px]"
        >
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-mono ${
                c.mark === "✓"
                  ? "text-[var(--fg)]"
                  : c.mark === "—"
                  ? "text-[var(--muted-faint)]"
                  : "text-[var(--muted)] italic font-sans text-[12px]"
              }`}
            >
              {c.mark}
            </span>
            {c.note &&
              (c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-[var(--muted)] hover:text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-2 transition"
                >
                  {c.note}
                </a>
              ) : (
                <span className="text-[12px] text-[var(--muted)]">
                  {c.note}
                </span>
              ))}
          </div>
        </td>
      ))}
    </tr>
  );
}

/* ============================================================
   00:03 — THREE MONTHS
   ============================================================ */

function SectionThreeMonths() {
  return (
    <section
      id="three-months"
      className="bg-[var(--bg)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-[1080px] px-8 py-20 md:py-28">
        <div className="flex items-baseline gap-4 mb-2">
          <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--muted-faint)]">
            00:03
          </span>
          <span className="section-marker">Three Months</span>
        </div>
        <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.1] tracking-tight font-medium text-[var(--fg)] max-w-[820px]">
          What the first three months{" "}
          <span className="italic-muted">would</span> look like.
        </h2>
        <p className="mt-6 text-[15.5px] leading-[1.65] text-[var(--muted)] max-w-[700px]">
          Calibrated against the gap audit above. Final priority resets against
          your week-one priorities, not mine.
        </p>

        <div className="mt-14 space-y-12">
          <MonthBlock
            code="00:03:01"
            month="Month 1"
            title="Diagnose and ship the first wave"
            body={
              <>
                <p className="mb-3">
                  <span className="font-mono text-[12px] text-[var(--muted)] mr-2">
                    Wk 1
                  </span>
                  Extend this gap audit to every public Sahil/Flowstate signal
                  — NAB recap, SVG, podcasts, LinkedIn, Forge-to-Field, every
                  conference appearance — and score each gap on close-ability ×
                  buyer-impact. Output: a living scorecard Aryan and I use to
                  prioritize the rest of the summer.
                </p>
                <p>
                  <span className="font-mono text-[12px] text-[var(--muted)] mr-2">
                    Wks 2–4
                  </span>
                  Ship three pieces of owned content, each closing one priority
                  gap. The buyer guide above is a sample of one. Plausible next
                  two: a sponsorship-measurement explainer (the Cuban
                  &ldquo;beyond enterprise&rdquo; thesis); a coaching-analysis
                  use-case page; a founder-origin essay tying Sahil&apos;s
                  CMU/student-athlete story to the four-jobs taxonomy.
                </p>
              </>
            }
            jdRefs={["JD #1", "JD #3", "JD #4"]}
          />
          <MonthBlock
            code="00:03:02"
            month="Month 2"
            title="Customer conversations and the collateral they unlock"
            body={
              <p>
                Sit in on every prospect and customer call the team runs
                alongside Aryan, listening for the language buyers actually use
                vs. the language Flowstate currently uses back at them. Convert
                the highest-signal three calls per week into one structured
                insight memo + one collateral artifact (one-pager, deck slide,
                or email sequence). Pilot one outbound campaign built around
                the buyer guide as the lead magnet; measure reply rate against
                current outbound.
              </p>
            }
            jdRefs={["JD #1", "JD #2", "JD #3", "JD #5"]}
          />
          <MonthBlock
            code="00:03:03"
            month="Month 3"
            title="Systematize and hand off"
            body={
              <p>
                Stand up the content/insight pipeline as a repeating system
                Aryan can keep running after I leave: one long-form piece per
                week, five customer-insight memos per month, a quarterly
                integration-matrix refresh. Co-author a &ldquo;what we learned
                this summer&rdquo; doc with Aryan and Sahil that distills which
                of the four jobs — highlights, coaching, sponsorship, sportsbook
                — buyers responded to most, with the conversation data to back
                it.
              </p>
            }
            jdRefs={["JD #6"]}
          />
        </div>

        <div className="mt-16 max-w-[820px] border-l-2 border-[var(--mint-deep)] pl-6 md:pl-8">
          <p className="font-serif text-[20px] md:text-[22px] leading-[1.5] text-[var(--fg)]">
            The point of writing this out across months, not weeks: the
            highest-leverage work of a Summer internship isn&apos;t what ships
            in the first four weeks &mdash;{" "}
            <span className="italic">
              it&apos;s whether the system that keeps shipping is still alive
              on Day 90.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function MonthBlock({
  code,
  month,
  title,
  body,
  jdRefs,
}: {
  code: string;
  month: string;
  title: string;
  body: React.ReactNode;
  jdRefs: string[];
}) {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-[180px_1fr] gap-6 lg:gap-10">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-faint)] mb-2">
          {code}
        </p>
        <p className="font-serif text-[24px] font-medium text-[var(--fg)] tracking-tight">
          {month}
        </p>
      </div>
      <div>
        <h3 className="font-serif text-[22px] md:text-[24px] font-medium text-[var(--fg)] mb-5 tracking-tight max-w-[640px]">
          {title}
        </h3>
        <div className="text-[15.5px] leading-[1.7] text-[var(--fg-soft)] max-w-[680px]">
          {body}
        </div>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {jdRefs.map((ref) => (
            <span
              key={ref}
              className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted)] bg-[var(--mint)] rounded-full px-2.5 py-1"
            >
              {ref}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ============================================================
   SOURCES + SIGN-OFF
   ============================================================ */

function Sources() {
  return (
    <section
      id="sources"
      className="bg-[var(--surface-tint)] border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-[1080px] px-8 py-16">
        <p className="section-marker mb-6">Sources</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 text-[13px] leading-[1.6]">
          <SourceLink
            href="https://www.flowstatehq.com/"
            label="flowstatehq.com — homepage"
          />
          <SourceLink
            href="https://www.flowstatehq.com/about"
            label="flowstatehq.com/about"
          />
          <SourceLink
            href="https://www.flowstatehq.com/use-cases/live-sports-highlights"
            label="flowstatehq.com/use-cases/live-sports-highlights"
          />
          <SourceLink
            href="https://www.flowstatehq.com/structured-extraction"
            label="flowstatehq.com/structured-extraction"
          />
          <SourceLink
            href="https://www.flowstatehq.com/smart-search"
            label="flowstatehq.com/smart-search"
          />
          <SourceLink
            href="https://www.flowstatehq.com/use-cases/compliance-tagging"
            label="flowstatehq.com/use-cases/compliance-tagging"
          />
          <SourceLink
            href="https://www.cmu.edu/news/stories/archives/2026/april/sports-tech-featured-in-high-stakes-draft-week-ai-showdown"
            label="CMU Forge-to-Field coverage (April 2026)"
          />
          <SourceLink
            href="https://www.sportsvideo.org/2026/03/31/svg-new-sponsor-spotlight-flowstate-ais-sahiah-shah-on-transforming-video-content-with-intelligent-ai-agents/"
            label="SVG Sponsor Spotlight (March 2026)"
          />
          <SourceLink
            href="https://www.linkedin.com/in/sahilbshah"
            label="Sahil Shah · LinkedIn"
          />
          <SourceLink
            href="https://www.iconik.io/integrations"
            label="Iconik Integrations page (verified April 2026)"
          />
          <SourceLink
            href="https://www.veritone.com/press-releases/veritone-and-iconik-partner-to-power-media-organizations-digital-content-monetization-capabilities"
            label="Veritone–Iconik partnership announcement (Sept 2022)"
          />
          <SourceLink
            href="https://www.backblaze.com/blog/ai-video-understanding-in-your-apps-with-twelve-labs-and-backblaze/"
            label="Twelve Labs / Blackbird / Backblaze case study"
          />
        </div>
      </div>
    </section>
  );
}

function SourceLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-baseline gap-1.5 text-[var(--muted)] hover:text-[var(--fg)] transition"
    >
      <ArrowUpRight className="w-3 h-3 flex-shrink-0 translate-y-[2px]" />
      <span className="underline decoration-[var(--border-strong)] underline-offset-3 decoration-1 hover:decoration-[var(--fg)]">
        {label}
      </span>
    </a>
  );
}

function SignOff() {
  return (
    <footer className="bg-[var(--bg)] border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1080px] px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
          <div>
            <p className="section-marker mb-4">Sidharth Sundaram</p>
            <p className="font-serif text-[24px] md:text-[28px] leading-[1.3] text-[var(--fg)] tracking-tight max-w-[480px]">
              Purdue MEM master&apos;s &apos;27. Four years B2B PM at upGrad
              and Interview Kickstart — both video-heavy education platforms,
              both buyer-side of the workflow Flowstate sells.
            </p>
            <p className="mt-5 text-[14px] leading-[1.6] text-[var(--muted)] max-w-[480px]">
              Built April 2026, public signal only. Every claim on this page
              traces to a URL above.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href="mailto:sidharth.rama@gmail.com"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-fg)] text-[13px] font-medium hover:opacity-90 transition"
            >
              <Mail className="w-3.5 h-3.5" />
              Email me
            </a>
            <a
              href="https://www.linkedin.com/in/sidharthsundaram/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[var(--border-strong)] text-[13px] text-[var(--fg)] hover:bg-[var(--hover)] transition"
            >
              LinkedIn
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-[var(--border)] flex items-center justify-between text-[11px] text-[var(--muted)]">
          <span className="font-mono uppercase tracking-[0.1em]">
            © 2026 · Sidharth Sundaram · Built for Flowstate AI
          </span>
          <a
            href="#hero"
            className="font-mono uppercase tracking-[0.1em] hover:text-[var(--fg)] transition"
          >
            ↑ Top
          </a>
        </div>
      </div>
    </footer>
  );
}
