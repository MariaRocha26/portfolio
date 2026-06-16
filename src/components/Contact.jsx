import { FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import Reveal from './Reveal';
import { SOCIALS } from '../data/content';

const socialLinks = [
  { href: SOCIALS.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
  { href: SOCIALS.whatsapp, label: 'WhatsApp', Icon: FaWhatsapp },
];

export default function Contact() {
  return (
    <section id="contato" className="relative px-6 pb-16 pt-24 text-center">
      <div className="mx-auto w-full max-w-[1120px]">
        <Reveal>
          <p className="mb-3.5 font-mono text-[0.8rem] tracking-[0.06em] text-accent-secondary">
            <span className="text-text-muted">// </span>contato
          </p>
          <h2 className="mb-4.5 font-display text-[clamp(2rem,6vw,3.4rem)] font-extrabold tracking-[-0.02em]">
            Vamos construir algo juntos.
          </h2>
          <p className="mx-auto mb-9.5 max-w-[48ch] text-[1.08rem] text-text-muted">
            Obrigada pela visita =)
          </p>

          <a
            href={`mailto:${SOCIALS.email}`}
            className="inline-block break-all font-display text-[clamp(1.4rem,5vw,2.6rem)] font-extrabold tracking-[-0.02em] text-text-primary transition-[color,text-shadow,transform] duration-300 hover:-translate-y-0.5 hover:text-accent-primary hover:[text-shadow:0_0_32px_rgba(192,132,252,0.7)]"
          >
            {SOCIALS.email}
          </a>

          <div className="mt-10 flex justify-center gap-4">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11.5 w-11.5 place-items-center rounded-xl border border-white/[0.08] bg-surface text-text-muted transition-[color,border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-accent-primary hover:text-white hover:shadow-[0_0_24px_-4px_rgba(192,132,252,0.55)]"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
