import { FiExternalLink } from 'react-icons/fi';
import Reveal from './Reveal';
import { PROJECTS } from '../data/content';

function FeaturedCard({ p }) {
  return (
    <article className="grid gap-8 rounded-2xl border border-white/[0.06] border-t-2 border-t-accent-primary bg-surface p-7 transition-[box-shadow,border-color] duration-300 hover:border-accent-primary/35 hover:shadow-[0_22px_50px_-28px_rgba(192,132,252,0.5)] sm:p-9 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
      {/* content */}
      <div>
        <div className="mb-3.5 font-mono text-[0.72rem] tracking-[0.04em] text-text-muted">{p.meta}</div>
        <h3 className="mb-3 font-display text-[1.6rem] font-extrabold tracking-[-0.01em]">{p.name}</h3>
        <p className="mb-5 max-w-[52ch] text-[0.96rem] text-text-muted">{p.desc}</p>

        <div className="mb-7 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-accent-secondary/[0.16] bg-accent-secondary/[0.08] px-2.5 py-1 font-mono text-[0.72rem] text-accent-secondary"
            >
              {t}
            </span>
          ))}
        </div>

        <a
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir ${p.name} ao vivo`}
          className="group inline-flex items-center gap-2.5 rounded-[10px] border border-accent-primary/45 bg-accent-primary/[0.05] px-6 py-3.5 text-[0.95rem] font-medium transition-[box-shadow,border-color,transform,background] duration-300 hover:-translate-y-0.5 hover:border-accent-primary hover:bg-accent-primary/[0.12] hover:shadow-[0_0_24px_-4px_rgba(192,132,252,0.55)]"
        >
          Ver projeto ao vivo
          <FiExternalLink size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>

      {/* decorative QR-style accent (nods to the QR Code app) */}
      <div className="hidden place-items-center lg:grid" aria-hidden="true">
        <div className="grid grid-cols-5 gap-1.5 rounded-xl border border-white/[0.07] bg-bg/40 p-4">
          {[1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1].map((on, i) => (
            <span
              key={i}
              className={`h-3.5 w-3.5 rounded-[3px] ${
                on ? 'bg-accent-primary/80 shadow-[0_0_8px_-2px_var(--color-accent-primary)]' : 'bg-white/[0.04]'
              }`}
            />
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="relative px-6 py-24">
      <div className="mx-auto w-full max-w-[1120px]">
        <Reveal>
          <p className="mb-3.5 font-mono text-[0.8rem] tracking-[0.06em] text-accent-secondary">
            <span className="text-text-muted">// </span>projeto
          </p>
          <h2 className="mb-12 font-display text-[clamp(1.7rem,4vw,2.5rem)] font-extrabold tracking-[-0.02em]">
            Projeto em destaque.
          </h2>
        </Reveal>

        <Reveal className="mx-auto max-w-[760px]">
          <FeaturedCard p={PROJECTS[0]} />
        </Reveal>
      </div>
    </section>
  );
}
