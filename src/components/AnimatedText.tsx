"use client";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

export default function AnimatedText({ text }: { text: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const display = useTransform(rounded, (v) => text.slice(0, v));
  const [done, setDone] = useState(false);

  useEffect(() => {
    const controls = animate(count, text.length, {
      type: "tween",
      duration: 4,
      ease: "linear",
      onComplete: () => setDone(true),
    });
    return controls.stop;
  }, [text]);

  return <p className={done ? "opacity-70" : ""}><motion.span>{display}</motion.span></p>;
}
