"use client";

import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface ParallaxProduct {
  title: string;
  link: string;
  thumbnail: string;
}

export const HeroParallax = ({
  products,
  badge = "Portofolio Pilihan",
  title = "Karya digital yang",
  titleItalic = "dirancang untuk berdampak.",
  description = "Kami membangun website, platform SaaS, dan produk digital dengan teknologi modern—cepat, rapi, dan siap berkembang bersama bisnis Anda.",
}: {
  products: ParallaxProduct[];
  badge?: string;
  title?: string;
  titleItalic?: string;
  description?: string;
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Silky, zero-bounce spring physics for smooth scroll tracking
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.001,
  });

  const translateX = useTransform(smoothProgress, [0, 1], [-120, 420]);
  const translateXReverse = useTransform(smoothProgress, [0, 1], [120, -420]);
  const rotateX = useTransform(smoothProgress, [0.05, 0.38], [12, 0]);
  const rotateZ = useTransform(smoothProgress, [0.05, 0.38], [7, 0]);
  const opacity = useTransform(smoothProgress, [0.05, 0.3], [0.4, 1]);
  const translateY = useTransform(smoothProgress, [0.05, 0.38], [-110, 20]);

  return (
    <div
      ref={ref}
      className="relative flex flex-col overflow-hidden py-24 antialiased [perspective:1200px] [transform-style:preserve-3d] sm:py-32"
    >
      <Header
        badge={badge}
        title={title}
        titleItalic={titleItalic}
        description={description}
      />

      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className="mt-10 will-change-transform sm:mt-16"
        // Soft edge fade so cards glide in/out smoothly on wide screens
      >
        <div
          className="space-y-8 sm:space-y-12"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <motion.div className="flex flex-row-reverse space-x-6 space-x-reverse sm:space-x-10 sm:space-x-reverse">
            {firstRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateX}
                key={product.title}
              />
            ))}
          </motion.div>

          <motion.div className="flex flex-row space-x-6 sm:space-x-10">
            {secondRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateXReverse}
                key={product.title}
              />
            ))}
          </motion.div>

          <motion.div className="flex flex-row-reverse space-x-6 space-x-reverse sm:space-x-10 sm:space-x-reverse">
            {thirdRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateX}
                key={product.title}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export const Header = ({
  badge,
  title,
  titleItalic,
  description,
}: {
  badge: string;
  title: string;
  titleItalic: string;
  description: string;
}) => {
  return (
    <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-7 rounded-full bg-[#c6a56b]" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
              {badge}
            </span>
          </div>
          <h2
            className="mt-4 text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl sm:leading-[1.06]"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            {title}{" "}
            <span className="italic font-normal text-[#5a5853]">{titleItalic}</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#7d7c79]">
          {description}
        </p>
      </div>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: ParallaxProduct;
  translate: MotionValue<number>;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.28, ease: [0.2, 0.8, 0.2, 1] },
      }}
      key={product.title}
      className="group/product relative w-[18.5rem] flex-shrink-0 rounded-[22px] border border-[#e5e2da] bg-[#fdfdfc] p-2.5 shadow-[0_18px_45px_-28px_rgba(30,25,18,0.24)] transition-colors duration-300 hover:border-[#c6a56b]/70 sm:w-[27rem]"
    >
      <Link
        href={product.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="relative h-48 w-full overflow-hidden rounded-[14px] bg-[#0e0e10] sm:h-64">
          <Image
            src={product.thumbnail}
            height={600}
            width={600}
            className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover/product:scale-[1.04]"
            alt={product.title}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0e10]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/product:opacity-100" />
        </div>

        <div className="flex items-center justify-between px-2 pt-3 pb-1">
          <h3 className="text-sm font-medium tracking-tight text-[#141414]">
            {product.title}
          </h3>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#e5e2da] bg-[#f7f5f0] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#5a5955] transition-colors group-hover/product:border-[#141414] group-hover/product:bg-[#0e0e10] group-hover/product:text-[#c6a56b]">
            Kunjungi
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
};
