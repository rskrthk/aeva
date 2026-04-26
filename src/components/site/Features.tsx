import { motion } from "framer-motion";

const features = [
  {
    stat: "150+ IQ",
    badge: "Thinks like a high-IQ specialist.",
    title: "Sharp Mind",
    body: "AEVA's cognitive engine is tuned for precision. You get intelligence you can actually trust.",
  },
  {
    stat: "0.1mm Precision",
    badge: "Not a Threat",
    title: "Like a Person",
    body: "AEVA moves with the posture of a human, not a machine. Walking, lifting, turning, navigating tight spaces.",
  },
  {
    stat: "96% Human Motion",
    badge: "96% of human movement capability",
    title: "Full Control",
    body: "AEVA's hands deliver near-human precision. Cooking, cleaning, sewing a button, feels natural and controlled.",
  },
  {
    stat: "24h Runtime",
    badge: "24h of battery life",
    title: "No Strain",
    body: "AEVA can stand, kneel, crouch and move for hours without fatigue. No wobble, no slowdown, no complaints.",
  },
];

export function Features() {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
        >
          [01] / Capabilities
        </motion.p>

        <div className="grid gap-px bg-border md:grid-cols-2">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-background p-10 md:p-14 transition-colors hover:bg-card"
            >
              <span className="corner-tl opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="corner-tr opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="corner-bl opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="corner-br opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-primary">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse-ring" />
                {f.badge}
              </div>

              <div className="mt-8 font-mono text-sm text-muted-foreground">
                {f.stat}
              </div>

              <h3 className="mt-2 font-display text-5xl md:text-7xl font-extralight tracking-tight">
                {f.title}
              </h3>

              <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
                {f.body}
              </p>

              <div className="mt-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-foreground/60">
                <span>0{i + 1}</span>
                <span className="h-px flex-1 bg-border" />
                <span>SYS</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
