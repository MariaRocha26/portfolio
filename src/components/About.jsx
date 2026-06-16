import Reveal from './Reveal';
import { STATS } from '../data/content';

export default function About() {
  return (
    <section id="sobre" className="relative px-6 py-24">
      <div className="mx-auto w-full max-w-[1120px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Reveal>
            <p className="mb-3.5 font-mono text-[0.8rem] tracking-[0.06em] text-accent-secondary">
              <span className="text-text-muted">// </span>sobre
            </p>
            <h2 className="mb-4.5 font-display text-[clamp(1.7rem,4vw,2.5rem)] font-extrabold tracking-[-0.02em]">
              Engenharia com personalidade.
            </h2>
            <div className="space-y-4.5 text-text-muted">
              <p className="max-w-[56ch]">
                Sou a <strong className="font-medium text-text-primary">Maria Rita</strong> —
                estudante do 5º semestre de Engenharia de Computação na UFGD e Técnica em Informática
                para Internet pelo IFMS. Estou em busca da minha primeira oportunidade profissional em{' '}
                <strong className="font-medium text-text-primary">Business Intelligence</strong>.
              </p>
              <p className="max-w-[56ch]">
                Tenho base sólida em lógica de programação, estatística descritiva e manipulação de
                dados com Python, Power BI (DAX e M) e Excel. Gosto de transformar dados brutos em{' '}
                <strong className="font-medium text-text-primary">
                  indicadores claros que apoiam a tomada de decisão
                </strong>
                , sempre com atenção à LGPD.
              </p>
              <p className="max-w-[56ch]">
                Comunicação é meu forte: sou a ponte entre a tecnologia e as áreas de negócio. Fora do
                código, já fui apresentadora de TV, host de podcast e medalhista de robótica.
              </p>
            </div>
          </Reveal>

          <Reveal className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/[0.06] bg-surface px-6 py-5.5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent-primary/40"
              >
                <div className="mb-2 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text font-display text-[2.2rem] font-extrabold leading-none tracking-[-0.02em] text-transparent">
                  {s.num}
                </div>
                <div className="text-[0.92rem] text-text-muted">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
