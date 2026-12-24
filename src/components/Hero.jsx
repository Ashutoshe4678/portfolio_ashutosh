import { useState } from "react";
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  MapPin,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Hi, I&apos;m{" "}
              <span className="text-gradient-accent">{PROFILE.name}</span>
            </h1>

            <p className="mt-4 text-lg font-medium text-slate-300 sm:text-xl">
              {PROFILE.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
              {PROFILE.subtitle}
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" />
                    Copy Email
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-slate-400 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-slate-400 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode"
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-slate-400 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <Code2 className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Identity / Terminal Card */}
          <div className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-2xl p-6">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {PROFILE.avatarUrl ? (
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      className="h-14 w-14 rounded-xl object-cover ring-2 ring-cyan-400/30"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 font-mono text-lg font-bold text-cyan-300 ring-1 ring-cyan-400/30">
                      {PROFILE.initials}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-xs text-cyan-300/90">
                      @dtu_software_eng
                    </p>
                  </div>
                </div>
                <Terminal className="h-5 w-5 text-slate-500" />
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-[#05070c]/90 p-4 font-mono text-xs leading-relaxed text-slate-300">
                <div className="mb-2 flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-2 text-[11px] text-slate-500">
                    profile.json
                  </span>
                </div>
                <pre className="overflow-x-auto text-[12px]">
                  <code>
                    <span className="text-slate-500">{"{"}</span>
                    {"\n  "}
                    <span className="text-cyan-300">&quot;university&quot;</span>
                    : <span className="text-emerald-300">&quot;DTU (2023–2027)&quot;</span>,
                    {"\n  "}
                    <span className="text-cyan-300">&quot;focus&quot;</span>: [
                    <span className="text-amber-300">&quot;Computer Vision&quot;</span>,{" "}
                    <span className="text-amber-300">&quot;RAG&quot;</span>,{" "}
                    <span className="text-amber-300">&quot;C++ Systems&quot;</span>],
                    {"\n  "}
                    <span className="text-cyan-300">&quot;recent&quot;</span>:{" "}
                    <span className="text-emerald-300">
                      &quot;AI/ML Intern @ VektorDynamics&quot;
                    </span>
                    ,
                    {"\n  "}
                    <span className="text-cyan-300">&quot;dsa&quot;</span>:{" "}
                    <span className="text-purple-300">&quot;600+ problems solved&quot;</span>
                    {"\n"}
                    <span className="text-slate-500">{"}"}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Key Highlights Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PROFILE.highlights.map((item) => (
            <div
              key={item.label}
              className="glass-card rounded-2xl px-5 py-4 transition"
            >
              <div className="font-mono text-2xl font-bold text-white sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-400">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
