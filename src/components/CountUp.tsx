import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { EASE_OUT } from "../lib/motion";

type CountUpProps = { value: number; prefix?: string; suffix?: string; duration?: number };

export function CountUp({ value, prefix = "", suffix = "", duration = 2 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const text = useTransform(count, (v) => `${prefix}${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration, ease: EASE_OUT });
    return () => controls.stop();
  }, [inView, count, value, duration]);

  return (
    <span ref={ref}>
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
      <motion.span aria-hidden="true">{text}</motion.span>
    </span>
  );
}
