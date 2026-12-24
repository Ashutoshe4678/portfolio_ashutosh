import { Code2, Mail, Phone } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

const CURRENT_YEAR = new Date().getFullYear();

export default function ContactFooter() {
  return (
    <footer id="contact" className="border-t border-slate-800/80 pt-16 pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="glass-card rounded-3xl p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Contact
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s build something impactful.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                Always open to discussing AI/ML engineering, computer vision,
                systems programming in C++, or software engineering
                opportunities.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <Phone className="h-4 w-4 text-cyan-400" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {PROFILE.name}. Built with React &amp;
            Tailwind CSS.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-slate-200"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-slate-200"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-slate-200"
            >
              <Code2 className="h-3.5 w-3.5" />
              LeetCode
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
