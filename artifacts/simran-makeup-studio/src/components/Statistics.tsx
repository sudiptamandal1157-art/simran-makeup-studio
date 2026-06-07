import React from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "Happy Reviews", value: 77, suffix: "+" },
  { label: "Happy Clients", value: 1000, suffix: "+" },
  { label: "Star Rating", value: 5, suffix: "★" },
  { label: "Service", value: 24, suffix: "/7" },
];

function Counter({ from, to, duration = 2, suffix = "" }: { from: number, to: number, duration?: number, suffix?: string }) {
  const nodeRef = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true });

  React.useEffect(() => {
    if (!inView) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      const currentVal = Math.floor(easeProgress * (to - from) + from);
      
      if (nodeRef.current) {
        nodeRef.current.textContent = currentVal.toString() + suffix;
      }
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [inView, from, to, duration, suffix]);

  return <span ref={nodeRef}>{from}{suffix}</span>;
}

export default function Statistics() {
  return (
    <section className="py-20 bg-primary text-primary-foreground relative">
      <div className="absolute inset-0 bg-black/10" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center flex flex-col items-center justify-center space-y-2"
            >
              <div className="text-4xl md:text-6xl font-serif font-bold drop-shadow-sm">
                <Counter from={0} to={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm md:text-base font-medium tracking-wider uppercase opacity-90">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
