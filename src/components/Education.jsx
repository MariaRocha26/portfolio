import { FiAward, FiCheck } from 'react-icons/fi';
import Reveal from './Reveal';
import { EDUCATION, ACHIEVEMENTS, CERTIFICATIONS } from '../data/content';

export default function Education() {
  return (
    <section id="formacao" className="relative px-6 py-24">
      <div className="mx-auto w-full max-w-[1120px]">
        <Reveal>
          <p className="mb-3.5 font-mono text-[0.8rem] tracking-[0.06em] text-accent-secondary">
            <span className="text-text-muted">// </span>formação
          </p>
          <h2 className="mb-12 font-display text-[clamp(1.7rem,4vw,2.5rem)] font-extrabold tracking-[-0.02em]">
            Formação & conquistas.
          </h2>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* education timeline */}
          <Reveal>
            <ol className="relative border-l border-white/[0.08] pl-7">
              {EDUCATION.map((e) => (
                <li key={e.degree} className="relative mb-9 last:mb-0">
                  <span className="absolute -left-[34px] top-1.5 grid h-3.5 w-3.5 place-items-center rounded-full border-2 border-accent-primary bg-bg">
                    <span className="h-1 w-1 rounded-full bg-accent-primary" />
                  </span>
                  <p className="mb-1 font-mono text-[0.72rem] tracking-[0.04em] text-accent-secondary">
                    {e.period}
                  </p>
                  <h3 className="mb-1 font-display text-[1.15rem] font-extrabold leading-snug">
                    {e.degree}
                  </h3>
                  <p className="mb-2 text-[0.92rem] text-text-primary">{e.org}</p>
                  <p className="max-w-[52ch] text-[0.9rem] text-text-muted">{e.detail}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* achievements + certifications */}
          <Reveal className="space-y-9">
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-[0.78rem] tracking-[0.04em] text-accent-secondary">
                <FiAward size={14} className="text-accent-primary" /> conquistas
              </div>
              <ul className="space-y-2.5">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-[0.92rem] text-text-primary">
                    <FiCheck size={16} className="mt-1 shrink-0 text-accent-primary" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-[0.78rem] tracking-[0.04em] text-accent-secondary">
                <span className="h-1.5 w-1.5 rounded-sm bg-accent-primary" /> certificações
              </div>
              <div className="flex flex-wrap gap-2.5">
                {CERTIFICATIONS.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/[0.07] bg-surface px-3.5 py-2 text-[0.83rem] text-text-muted transition-[border-color,color] duration-200 hover:border-accent-primary hover:text-text-primary"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
