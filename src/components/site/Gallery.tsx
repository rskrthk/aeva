import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import stairs from "@/assets/robot-stairs.jpg";
import cooking from "@/assets/robot-cooking.jpg";
import sewing from "@/assets/robot-sewing.jpg";
import climbing from "@/assets/robot-climbing.jpg";

const slides = [
  { img: stairs, title: "Human-Level Balance on Every Step", tag: "TERRAIN" },
  { img: cooking, title: "Cooking With Confidence", tag: "DOMESTIC" },
  { img: sewing, title: "Fine Motor Control", tag: "PRECISION" },
  { img: climbing, title: "Where Humans Won't Go", tag: "EXTREME" },
];

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-65%"]);

  return (
    <section ref={ref} className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
        >
          [02] / Built to Handle Complexity
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-6 max-w-4xl font-display text-5xl md:text-7xl font-extralight leading-[0.95] tracking-tight"
        >
          With clarity and control.
        </motion.h2>
      </div>

      <motion.div
        style={{ x }}
        className="mt-20 flex gap-6 will-change-transform"
      >
        {slides.map((s, i) => (
          <div
            key={i}
            className="group relative h-[60vh] w-[80vw] md:w-[55vw] flex-shrink-0 overflow-hidden bg-card"
          >
            <motion.img
              src={s.img}
              alt={s.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

            <span className="corner-tl !border-foreground" />
            <span className="corner-tr !border-foreground" />
            <span className="corner-bl !border-foreground" />
            <span className="corner-br !border-foreground" />

            <div className="absolute top-6 left-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-foreground">
              <span className="inline-block h-1.5 w-1.5 bg-primary animate-blink" />
              {s.tag} · 0{i + 1}
            </div>

            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="font-display text-3xl md:text-5xl font-extralight tracking-tight text-glow">
                {s.title}
              </h3>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
