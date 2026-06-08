"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

type GridImage = { src: string; alt: string };

export function ImageGrid({ images }: { images: readonly GridImage[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
      {images.map((img, i) => (
        <motion.li
          key={img.src}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.35, delay: i * 0.03 }}
        >
          <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted">
            <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(min-width: 768px) 33vw, 50vw" />
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
