import { motion } from "framer-motion";

const stats = [
  { val: "24h", label: "Battery Life" },
  { val: "12dB", label: "Operating Noise" },
  { val: "0.00°", label: "Variable Drift" },
];

export function Stats() {
  return (
    <section className="border-y border-border py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.8 }}
            className="border-b md:border-b-0 md:border-r border-border last:border-0 px-8 py-12 text-center"
          >
            <div className="font-display text-7xl md:text-8xl font-extralight tracking-tighter text-glow">
              {s.val}
            </div>
            <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              ◇ {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
