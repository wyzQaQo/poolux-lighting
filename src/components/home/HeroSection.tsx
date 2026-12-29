"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Shield, Zap, Anchor } from "lucide-react";
import { motion } from "motion/react";
import { localizePath, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const t = getMessages(locale).hero;
  const trustIcons = [Shield, Zap, Anchor];

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      life: number;
      maxLife: number;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnParticle = () => {
      const y = canvas.height * (0.6 + Math.random() * 0.4);
      particles.push({
        x: Math.random() * canvas.width,
        y,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.8 - 0.2,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.2,
        life: 0,
        maxLife: 80 + Math.random() * 120,
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < 5; i++) {
        const x =
          canvas.width *
          (0.2 + i * 0.15 + Math.sin(Date.now() * 0.0003 + i) * 0.05);
        const gradient = ctx.createLinearGradient(x, 0, x, canvas.height * 0.7);
        gradient.addColorStop(0, "rgba(14, 165, 233, 0.08)");
        gradient.addColorStop(0.5, "rgba(14, 165, 233, 0.03)");
        gradient.addColorStop(1, "rgba(14, 165, 233, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(x - 80, 0);
        ctx.lineTo(x + 80, 0);
        ctx.lineTo(x + 30, canvas.height * 0.7);
        ctx.lineTo(x - 30, canvas.height * 0.7);
        ctx.closePath();
        ctx.fill();
      }

      if (particles.length < 60 && Math.random() < 0.3) {
        spawnParticle();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        const progress = p.life / p.maxLife;
        const alpha = p.alpha * (1 - progress) * Math.sin(progress * Math.PI);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14, 165, 233, ${alpha})`;
        ctx.fill();

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden pt-20 pb-16">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, #040D18 0%, #0A1628 50%, #0F1F3A 100%)",
        }}
      />

      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#040D18]/60 via-transparent to-[#040D18]" />
      <div className="absolute bottom-0 left-0 right-0 z-[1] h-56 bg-gradient-to-t from-[#040D18] to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex justify-center"
          >
            <span
              dir="ltr"
              className="inline-flex items-center gap-2 rounded-full border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-4 py-1.5 text-xs font-semibold text-[#38BDF8]"
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              {t.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="text-center text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            {t.titleLine1}
            <br />
            <span className="bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#06B6D4] bg-clip-text text-transparent">
              {t.titleLine2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-white/65 md:text-lg"
          >
            {t.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href={localizePath(locale, "/products")}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0EA5E9]/25 transition-opacity hover:opacity-95"
            >
              <span>{t.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={localizePath(locale, "/contact")}
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t.secondaryCta}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48 }}
            className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6"
          >
            {t.trust.map((item, idx) => {
              const Icon = trustIcons[idx] || Shield;
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-center backdrop-blur-sm"
                >
                  <Icon className="h-6 w-6 text-[#0EA5E9]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">
                    {item.label}
                  </span>
                  <span className="text-xs text-white/50">{item.desc}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
