import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function TopBar() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      const ss = String(d.getSeconds()).padStart(2, "0");
      setTime(`${hh}:${mm}:${ss}`);
    };
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);

  const date = new Intl.DateTimeFormat("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-40 border-b border-border/60 bg-background/60 backdrop-blur-md"
    >
      <div className="flex items-center justify-between px-4 py-2 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
        <div className="flex items-center gap-3">
          <span className="text-foreground">‹</span>
          <span>{date}</span>
          <span className="text-foreground/40">/</span>
          <span className="text-foreground">{time}</span>
          <span className="text-foreground">›</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {["ORDER OPEN", "BUILD", "CALIB", "PACK", "SHIPPED"].map((s, i) => (
            <span
              key={s}
              className={i === 0 ? "text-primary" : "text-muted-foreground/60"}
            >
              {i === 0 && (
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary animate-blink" />
              )}
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-sm bg-primary animate-blink" />
          <span className="inline-block h-1.5 w-1.5 rounded-sm bg-primary animate-blink [animation-delay:200ms]" />
          <span className="inline-block h-1.5 w-1.5 rounded-sm bg-primary animate-blink [animation-delay:400ms]" />
          <span className="ml-2 text-foreground">ALL SYSTEMS O.K.</span>
        </div>
      </div>
    </motion.div>
  );
}
