import { motion, useReducedMotion } from 'framer-motion';
import Terminal from './Terminal';

function HeroArt() {
  const reduce = useReducedMotion();
  const spin = (duration, reverse = false) =>
    reduce
      ? {}
      : { animate: { rotate: reverse ? -360 : 360 }, transition: { duration, ease: 'linear', repeat: Infinity } };

  return (
    <div className="relative mx-auto grid aspect-square w-full max-w-[460px] place-items-center" aria-hidden="true">
      <div className="grid-bg" />

      <motion.div className="orbit h-full w-full" {...spin(28)}>
        <span className="node bg-accent-primary shadow-[0_0_14px_var(--color-accent-primary)]" />
      </motion.div>
      <motion.div className="orbit h-[72%] w-[72%]" {...spin(20, true)}>
        <span className="node bg-accent-secondary shadow-[0_0_14px_var(--color-accent-secondary)]" />
      </motion.div>
      <motion.div className="orbit h-[46%] w-[46%]" {...spin(14)}>
        <span className="node bg-text-primary shadow-[0_0_12px_rgba(255,255,255,0.6)]" />
      </motion.div>

      <div className="relative grid h-23 w-23 place-items-center rounded-[22px] border border-accent-primary/45 bg-gradient-to-br from-accent-primary/20 to-accent-secondary/15 font-mono text-[1.7rem] text-accent-primary shadow-[0_0_40px_-8px_rgba(192,132,252,0.6),inset_0_0_20px_rgba(192,132,252,0.15)] motion-safe:animate-float">
        &lt;/&gt;
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <header
      id="top"
      className="flex min-h-screen items-center px-6 pb-16 pt-24"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* left */}
          <div>
            <span className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent-secondary/30 bg-accent-secondary/[0.05] px-3.5 py-1.5 font-mono text-[0.82rem] text-accent-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary shadow-[0_0_10px_var(--color-accent-secondary)] motion-safe:animate-pulse-dot" />
              em busca da primeira oportunidade em BI
            </span>

            <h1 className="mb-5 font-display text-[clamp(2.5rem,7vw,4.2rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
              Transformo dados em{' '}
              <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                decisões.
              </span>
            </h1>

            <p className="mb-7 max-w-[48ch] text-[1.08rem] text-text-muted">
              Estudante de Engenharia de Computação e Técnica em Informática, com base sólida em
              dados, estatística e desenvolvimento. Onde a tecnologia encontra o negócio.
            </p>

            <Terminal />

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projetos"
                className="group inline-flex items-center gap-2.5 rounded-[10px] border border-accent-primary/45 bg-accent-primary/[0.05] px-6 py-3.5 text-[0.95rem] font-medium transition-[box-shadow,border-color,transform,background] duration-300 hover:-translate-y-0.5 hover:border-accent-primary hover:bg-accent-primary/[0.12] hover:shadow-[0_0_24px_-4px_rgba(192,132,252,0.55)]"
              >
                Ver meu trabalho
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contato"
                className="inline-flex items-center rounded-[10px] border border-white/[0.12] px-6 py-3.5 text-[0.95rem] font-medium transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent-primary"
              >
                Vamos conversar
              </a>
            </div>
          </div>

          {/* right */}
          <HeroArt />
        </div>
      </div>
    </header>
  );
}
