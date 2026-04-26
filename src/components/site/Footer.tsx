export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <div className="font-display text-3xl font-extralight tracking-[0.3em]">ΛΞVΛ</div>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            © 2026 Aeva Robotics — All Systems O.K.
          </p>
        </div>
        <nav className="flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {["Technical", "Mission", "News", "Pre-Order", "Contact"].map((l) => (
            <a key={l} href="#" className="hover:text-foreground transition-colors">
              {l}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
