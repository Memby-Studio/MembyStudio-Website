"use client";

import { useRef } from "react";
import { motion, useReducedMotion, Variants } from "motion/react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Image from "next/image";
import {
  SiInstagram,
  SiFacebook,
  SiTiktok,
  SiWhatsapp,
  SiTrustpilot,
  SiGoogle,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import {
  BRAND_MOTION,
  fadeUp,
  staggerContainer,
  gsapBrand,
} from "./brandMotion";

const SOCIALS = [
  { name: "Instagram", href: "#", Icon: SiInstagram },
  { name: "Facebook", href: "#", Icon: SiFacebook },
  { name: "LinkedIn", href: "#", Icon: FaLinkedin },
  { name: "TikTok", href: "#", Icon: SiTiktok },
  { name: "WhatsApp", href: "#", Icon: SiWhatsapp },
  { name: "Google Business", href: "#", Icon: SiGoogle },
  { name: "Trustpilot", href: "#", Icon: SiTrustpilot },
];

const container = staggerContainer as Variants;
const item = fadeUp as Variants;

// Deterministic seeded pseudo-random (SSR-safe, no hydration mismatch)
function rnd(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const PARTICLE_COLORS = [
  "var(--white)",
  "var(--electric-lime)",
  "var(--robin-egg-blue)",
  "var(--copper)",
];

function makeParticles(n: number) {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    left: rnd(i * 12.9898 + 1) * 100,
    top: rnd(i * 78.233 + 2) * 100,
    size: 1 + rnd(i * 3.17 + 3) * 2,
    duration: 9 + rnd(i * 5.71 + 4) * 12,
    delay: rnd(i * 1.13 + 5) * 9,
    opacity: 0.12 + rnd(i * 9.97 + 6) * 0.28,
    color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
  }));
}

const PARTICLES = makeParticles(30);

export default function Hero() {
  const reduce = useReducedMotion();
  const scope = useRef<HTMLElement>(null);

  // GSAP — brand-adapted pulse on the accent dot (separate from Motion)
  useGSAP(
    () => {
      if (reduce) return;
      gsap.to(".accent-dot", {
        scale: gsapBrand.scale,
        repeat: -1,
        yoyo: true,
        duration: gsapBrand.duration / 2,
        ease: gsapBrand.ease,
      });
    },
    { scope }
  );

  return (
    <main className="coming-soon" ref={scope}>
      {/* Animated mesh-gradient background */}
      <div className="mesh-gradient" aria-hidden="true" />

      {/* Subtle particles */}
      <div className="particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={
              {
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                background: p.color,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
                ["--p-opacity" as string]: p.opacity,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <motion.div
        className="content"
        variants={container}
        initial={reduce ? false : "hidden"}
        animate="show"
      >
        <motion.span className="logo-wrap" variants={item}>
          <motion.div
            animate={reduce ? {} : { y: [0, -8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 5,
              ease: BRAND_MOTION.ease.inOut,
              delay: 1,
            }}
          >
            <Image
              src="/logo/logo-m.png"
              alt="MEMBY STUDIO"
              width={140}
              height={104}
              priority
              className="logo"
            />
          </motion.div>
        </motion.span>

        <motion.p className="brand" variants={item}>
          MEMBY  STUDIO
        </motion.p>

        {/* Hook */}
        <motion.h1 className="headline" variants={item}>
          Muy pronto
        </motion.h1>

        {/* Redes sociales */}
        <motion.div className="social" variants={item} aria-label="Redes sociales">
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              href={s.href}
              aria-label={s.name}
              title={s.name}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <s.Icon aria-hidden="true" />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Robin Egg Blue accent dot — animated with GSAP */}
      <span className="accent-dot" aria-hidden="true" />
    </main>
  );
}
