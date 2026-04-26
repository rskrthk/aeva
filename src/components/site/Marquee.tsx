export function Marquee({
  items,
  speed = "normal",
  className = "",
}: {
  items: string[];
  speed?: "slow" | "normal";
  className?: string;
}) {
  const animClass = speed === "slow" ? "animate-marquee-slow" : "animate-marquee";
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className={`flex w-max ${animClass}`}>
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mx-8 flex items-center gap-8 font-display text-5xl md:text-7xl font-extralight tracking-tight text-foreground/90"
          >
            {item}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
