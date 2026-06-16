import Reveal from './Reveal';
import { SKILL_GROUPS } from '../data/content';

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24">
      <div className="mx-auto w-full max-w-[1120px]">
        <Reveal>
          <p className="mb-3.5 font-mono text-[0.8rem] tracking-[0.06em] text-accent-secondary">
            <span className="text-text-muted">// </span>stack
          </p>
          <h2 className="mb-12 font-display text-[clamp(1.7rem,4vw,2.5rem)] font-extrabold tracking-[-0.02em]">
            Ferramentas que eu domino.
          </h2>
        </Reveal>

        <Reveal className="grid gap-7.5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="mb-4 flex items-center gap-2 font-mono text-[0.78rem] tracking-[0.04em] text-accent-secondary">
                <span className="h-1.5 w-1.5 rounded-sm bg-accent-primary" />
                {group.label}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="cursor-default rounded-full border border-white/[0.07] bg-surface px-3.5 py-2 text-[0.85rem] transition-[border-color,box-shadow,color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent-primary hover:text-white hover:shadow-[0_0_24px_-4px_rgba(192,132,252,0.55)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
