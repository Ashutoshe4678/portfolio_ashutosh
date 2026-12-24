import { Award, GraduationCap, Users } from "lucide-react";
import { ACHIEVEMENTS, EDUCATION, LEADERSHIP } from "../data/portfolioData";

export default function CredentialsSection() {
  return (
    <section id="credentials" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Background
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Education, Achievements &amp; Leadership
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-6">
            <div className="mb-6 flex items-center gap-2.5 text-cyan-300">
              <GraduationCap className="h-5 w-5" />
              <h3 className="text-lg font-bold text-white">Education</h3>
            </div>

            <div className="space-y-6 border-l border-slate-800 pl-5">
              {EDUCATION.map((edu) => (
                <div key={edu.institution} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-cyan-400 bg-[#07090f]" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-semibold text-white">
                      {edu.institution}
                    </h4>
                    <span className="font-mono text-xs text-slate-400">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-300">{edu.degree}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="rounded-md bg-cyan-500/10 px-2 py-0.5 font-mono text-cyan-300">
                      {edu.score}
                    </span>
                    <span>{edu.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements & Leadership */}
          <div className="space-y-6 lg:col-span-6">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2.5 text-cyan-300">
                <Award className="h-5 w-5" />
                <h3 className="text-lg font-bold text-white">Achievements</h3>
              </div>

              <ul className="space-y-4">
                {ACHIEVEMENTS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <div>
                      <p className="text-sm font-semibold text-slate-100">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2.5 text-indigo-300">
                <Users className="h-5 w-5" />
                <h3 className="text-lg font-bold text-white">
                  Leadership &amp; Responsibilities
                </h3>
              </div>

              <div className="space-y-4">
                {LEADERSHIP.map((item) => (
                  <div
                    key={item.org}
                    className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">
                        {item.role}
                      </span>
                      <span className="font-mono text-xs text-indigo-300">
                        {item.org}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
