import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { useScrolled } from '../hooks/useScrolled';
import { NAV_LINKS } from '../data/content';

export default function Navbar() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  const opaque = scrolled || open;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-100 border-b transition-[background,border-color,backdrop-filter] duration-300 ${
        opaque
          ? 'border-white/[0.07] bg-bg/70 backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1120px] items-center justify-between px-6">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-2.5 font-display text-[1.05rem] font-extrabold"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-accent-primary shadow-[0_0_12px_var(--color-accent-primary)]" />
          maria<span className="text-accent-primary">.</span>rita
        </a>

        {/* desktop links */}
        <ul className="hidden gap-7.5 text-[0.92rem] md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-text-muted transition-colors hover:text-text-primary"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-accent-primary transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="hidden items-center gap-2 rounded-[10px] border border-accent-primary/45 bg-accent-primary/[0.05] px-4 py-2 text-[0.86rem] font-medium transition-[box-shadow,border-color,transform,background] duration-300 hover:-translate-y-0.5 hover:border-accent-primary hover:bg-accent-primary/[0.12] hover:shadow-[0_0_24px_-4px_rgba(192,132,252,0.55)] md:inline-flex"
        >
          Contato <span>→</span>
        </a>

        {/* mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/[0.08] text-text-primary transition-colors hover:border-accent-primary md:hidden"
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="border-t border-white/[0.06] bg-bg/95 backdrop-blur-xl md:hidden">
          <ul className="mx-auto flex w-full max-w-[1120px] flex-col px-6 py-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/[0.04] py-3 text-text-muted transition-colors last:border-0 hover:text-text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
