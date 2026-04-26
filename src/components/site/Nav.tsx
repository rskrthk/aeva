import { motion } from "framer-motion";

export function Nav() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-9 left-0 right-0 z-30"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <a href="#" className="group flex items-center gap-2">
          <span className="font-display text-xl font-light tracking-[0.3em] text-foreground">
            <span className="inline-block transition-transform group-hover:translate-x-0.5">
              ΛΞVΛ
            </span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          <a
            href="#preorder"
            className="group relative inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-5 py-2 font-mono text-[11px] uppercase tracking-widest text-foreground backdrop-blur-md transition-all hover:border-primary hover:text-primary"
          >
            <span className="text-muted-foreground group-hover:text-primary">(</span>
            Pre-Order
            <span className="text-muted-foreground group-hover:text-primary">)</span>
          </a>
          <button className="group flex items-center gap-2 rounded-full border border-border bg-background/40 px-4 py-2 font-mono text-[11px] uppercase tracking-widest backdrop-blur-md hover:border-primary">
            Nav
            <span className="flex flex-col gap-1">
              <span className="block h-px w-4 bg-foreground" />
              <span className="block h-px w-3 bg-foreground" />
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
