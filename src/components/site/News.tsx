import { motion } from "framer-motion";
import mojave from "@/assets/news-mojave.jpg";
import lab from "@/assets/news-lab.jpg";

const news = [
  { img: mojave, title: "Field readiness test in Mojave", tag: "News · Basics" },
  { img: lab, title: "Inside AEVA's precision motion lab", tag: "News · Basics" },
];

export function News() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl md:text-7xl font-extralight tracking-tight"
          >
            Latest News
          </motion.h2>
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-widest hover:border-primary hover:text-primary"
          >
            ‹ All News ›
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {news.map((n, i) => (
            <motion.a
              href="#"
              key={n.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              whileHover={{ y: -6 }}
              className="group block overflow-hidden border border-border bg-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <motion.img
                  src={n.img}
                  alt={n.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <span className="corner-tl" />
                <span className="corner-tr" />
                <span className="corner-bl" />
                <span className="corner-br" />
              </div>
              <div className="p-6">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {n.tag}
                </div>
                <h3 className="mt-3 font-display text-2xl md:text-3xl font-light tracking-tight">
                  {n.title}
                </h3>
                <div className="mt-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-primary">
                  Read More
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
