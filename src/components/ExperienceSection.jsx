import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE } from "../data/portfolioData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Where I&apos;ve Built &amp; Shipped
          </h2>
        </div>

        <div className="space-y-6">
          {EXPERIENCE.map((exp) => (
            <div
              key={`${exp.company}-${exp.role}`}
              className="glass-card rounded-2xl p-6 transition sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2.5 text-cyan-300">
                    <Briefcase className="h-4 w-4" />
                    <span className="text-sm font-semibold">{exp.company}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-300"
                  >
                    {metric}
                  </span>
                ))}
              </div>

              <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-slate-300">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
