import { motion } from "framer-motion";
import portrait from "@/assets/robot-portrait.jpg";
import { Marquee } from "./Marquee";

export function PreOrder() {
  return (
    <section id="preorder" className="relative overflow-hidden border-t border-border">
      <Marquee
        items={["ONLY 820 UNITS REMAINING", "ONLY 820 UNITS REMAINING", "ONLY 820 UNITS REMAINING"]}
        className="border-b border-border py-6"
      />

      <div className="relative grid md:grid-cols-2">
        <div className="relative flex flex-col justify-center px-8 py-24 md:px-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
          >
            [04] / Reserve Your Unit
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-6xl md:text-8xl font-extralight leading-[0.9] tracking-tight text-glow"
          >
            Pre-Order
            <br />
            Aeva
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-8 max-w-md text-muted-foreground"
          >
            AEVA units are manufactured sequentially, tested individually, and assigned a unique serial ID. Claim your production slot.
          </motion.p>

          <motion.a
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative mt-12 inline-flex w-fit items-center gap-4 overflow-hidden rounded-full border border-primary bg-primary px-8 py-4 font-mono text-[11px] uppercase tracking-[0.3em] text-primary-foreground"
          >
            <span className="relative z-10">Pre-Order Now</span>
            <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
            <motion.span
              className="absolute inset-0 bg-foreground"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4 }}
            />
          </motion.a>

          <div className="mt-16 grid grid-cols-3 gap-6 font-mono text-[10px] uppercase tracking-widest">
            {[
              { l: "Unit", v: "AEVA-01" },
              { l: "Reserved", v: "180 / 1000" },
              { l: "Ship", v: "Q3 2026" },
            ].map((d) => (
              <div key={d.l} className="border-l border-border pl-4">
                <div className="text-muted-foreground">{d.l}</div>
                <div className="mt-1 text-foreground">{d.v}</div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[60vh] md:h-auto overflow-hidden"
        >
          <img
            src={portrait}
            alt="AEVA portrait"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
          <div className="absolute inset-0 scanline animate-scan opacity-30" />

          {/* HUD overlay */}
          <div className="absolute top-8 right-8 space-y-2 text-right font-mono text-[10px] uppercase tracking-widest text-foreground/70">
            <div>SCAN ID · 0xAEVA</div>
            <div>UNIT 01 / 1000</div>
            <div className="flex items-center justify-end gap-2">
              <span>LIVE</span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-blink" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
