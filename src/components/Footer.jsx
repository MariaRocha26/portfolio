export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-7 text-center font-mono text-[0.84rem] text-text-muted">
      © {new Date().getFullYear()} Maria Rita da Rocha · feito com{' '}
      <span className="text-accent-primary">♥</span> e muito café
    </footer>
  );
}
