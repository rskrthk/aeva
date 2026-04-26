import { motion } from "framer-motion";
import office from "@/assets/case-office.jpg";
import wildfire from "@/assets/case-wildfire.jpg";
import portrait from "@/assets/robot-portrait.jpg";

const cases = [
  {
    img: wildfire,
    title: "Deployment in Active Wildfire Conditions",
    quote:
      "AEVA extended our visibility when conditions were at their worst. The early flare-up alerts gave us critical minutes we wouldn't have had otherwise.",
    name: "Captain L. Moreno",
    role: "Wildland Ops · CA Fire Division",
    accuracy: "97",
  },
  {
    img: office,
    title: "Executive Assistance For NY AI-Tech Startup",
    quote:
      "AEVA quickly became the most dependable part of our daily operations. It handles the small things perfectly so our team can focus on the big ones.",
    name: "Regina Sorda",
    role: "Head of Engineering",
    accuracy: "97",
  },
  {
    img: portrait,
    title: "Sushi Restaurant Deployment",
    quote:
      "AEVA holds an accuracy level our staff can't maintain during heavy rush. Zero mistakes, zero delays.",
    name: "Hiro Tanaka",
    role: "Head Chef",
    accuracy: "99",
  },
];

export function CaseStudies() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
            >
              [03] / Mission LOG
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-4 font-display text-5xl md:text-7xl font-extralight tracking-tight"
            >
              Featured Case Studies
            </motion.h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              A live snapshot of AEVA's ongoing missions, deployments and case studies.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cases.map((c, i) => (
            <motion.a
              href="#"
              key={c.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden border border-border bg-card"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <motion.img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

                <span className="corner-tl" />
                <span className="corner-tr" />

                <div className="absolute top-4 left-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
                  <span className="inline-block h-1.5 w-1.5 bg-primary animate-blink" />
                  Mission · 0{i + 1}
                </div>

                <div className="absolute top-4 right-4 text-right font-mono text-[10px] uppercase tracking-widest text-foreground/80">
                  <div className="text-3xl font-display font-extralight text-foreground">
                    {c.accuracy}
                    <span className="text-base">%</span>
                  </div>
                  <div className="text-muted-foreground">Accuracy</div>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-display text-2xl font-light leading-tight text-foreground">
                    {c.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm leading-relaxed text-foreground/80">
                  "{c.quote}"
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 font-mono text-[10px] uppercase tracking-widest">
                  <div>
                    <div className="text-foreground">{c.name}</div>
                    <div className="text-muted-foreground">{c.role}</div>
                  </div>
                  <span className="text-primary transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
