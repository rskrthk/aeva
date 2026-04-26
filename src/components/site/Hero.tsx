import { motion } from "framer-motion";
import robotHero from "@/assets/robot-hero.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      {/* HUD frames */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="absolute right-8 top-32 hidden md:block"
      >
        <div className="ring-frame relative h-32 w-56 rounded-sm">
          <span className="corner-tl" />
          <span className="corner-tr" />
          <span className="corner-bl" />
          <span className="corner-br" />
          <div className="absolute -top-3 -right-3 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background">
            <span className="block h-2 w-2 rounded-full bg-primary animate-blink" />
          </div>
          <div className="overflow-hidden h-full relative">
            <div className="absolute inset-0 scanline animate-scan" />
          </div>
        </div>
      </motion.div>

      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 1.05 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="absolute inset-x-0 bottom-0 flex items-end justify-center"
      >
        <motion.img
          src={robotHero}
          alt="AEVA humanoid robot"
          className="h-[92vh] w-auto object-contain object-bottom select-none pointer-events-none"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Heading */}
      <div className="relative z-10 flex min-h-screen flex-col justify-center px-8 pt-24">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
        >
          ⌬ Funded by X-KOMBINATOR · Loved by Companies
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-display text-[clamp(4rem,16vw,16rem)] font-extralight leading-[0.85] tracking-tight text-glow"
        >
          Meet Aeva
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "40%" }}
          transition={{ delay: 1.6, duration: 1.4, ease: "easeOut" }}
          className="mt-8 h-px bg-gradient-to-r from-primary via-primary/60 to-transparent"
        />
      </div>

      {/* Bottom ticker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-8 right-8 z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
      >
        <span>SYS://AEVA-01 — STATUS: ONLINE</span>
        <span className="hidden md:flex items-center gap-2">
          <span className="inline-block h-1 w-1 rounded-full bg-primary animate-blink" />
          GIVE × AEVA — Estonia's digital agency partners with AEVA to shape next-gen.
        </span>
      </motion.div>
    </section>
  );
}
