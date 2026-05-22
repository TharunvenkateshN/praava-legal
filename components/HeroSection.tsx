"use client";
// components/HeroSection.tsx

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";
import {
  Receipt,
  Gavel,
  CheckSquare,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Lock,
  FileText
} from "lucide-react";
import FloatingCard from "./FloatingCard";

/* ─────────────────────────────────────────────
   Linear / YC Dot Grid Background
───────────────────────────────────────────── */
function YCBackground({ mouseX, mouseY }: { mouseX: any, mouseY: any }) {
  const shiftX = useTransform(mouseX, [-0.5, 0.5], [10, -10]);
  const shiftY = useTransform(mouseY, [-0.5, 0.5], [10, -10]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Super crisp dot grid */}
      <motion.div 
        className="absolute inset-[-10%] opacity-[0.4] dark:opacity-[0.15]"
        style={{ 
          x: shiftX, 
          y: shiftY,
          backgroundImage: 'radial-gradient(circle at 1px 1px, var(--text-tertiary) 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}
      />
      
      {/* Subtle radial masking to fade edges */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)] via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
      
      {/* Intense but contained YC blue glow behind heading */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[100px] opacity-[0.3] dark:opacity-[0.15]"
        style={{
          background: "radial-gradient(circle, rgba(37,72,255,0.4) 0%, transparent 60%)",
          top: "-10%",
          left: "-5%",
        }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   HeroSection
───────────────────────────────────────────── */
export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 100 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const parallaxShift1X = useTransform(smoothMouseX, [-0.5, 0.5], [20, -20]);
  const parallaxShift1Y = useTransform(smoothMouseY, [-0.5, 0.5], [20, -20]);
  const parallaxShift2X = useTransform(smoothMouseX, [-0.5, 0.5], [40, -40]);
  const parallaxShift2Y = useTransform(smoothMouseY, [-0.5, 0.5], [40, -40]);
  const parallaxShift3X = useTransform(smoothMouseX, [-0.5, 0.5], [-30, 30]);
  const parallaxShift3Y = useTransform(smoothMouseY, [-0.5, 0.5], [-30, 30]);

  if (!mounted) return null;

  return (
    <section id="hero" className="relative min-h-[calc(100vh-68px)] flex items-center overflow-hidden">
      <YCBackground mouseX={smoothMouseX} mouseY={smoothMouseY} />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-4 items-center py-16 md:py-20">
        
        {/* LEFT — Copy & CTA */}
        <div className="flex flex-col justify-center max-w-[580px]">
          <div className="entrance-1 inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-full mb-7 bg-[var(--accent-gold)]/10 border border-[var(--accent-gold)]/20 backdrop-blur-sm">
            <Cpu size={14} className="text-[var(--accent-gold)]" />
            <span className="text-[11px] font-space font-bold text-[var(--accent-gold)] tracking-widest uppercase">
              The AI Operating System
            </span>
          </div>

          <h1 className="entrance-2 font-space text-[2.7rem] md:text-[3.5rem] xl:text-[4.2rem] leading-[1.05] tracking-tight font-medium text-[var(--text-primary)] mb-6">
            Legal workflows,
            <br className="hidden sm:block" />
            documents, and knowledge —
            <br className="hidden sm:block" />
            <span className="font-bold italic tracking-tight text-[var(--accent-gold)]">
              unified by AI.
            </span>
          </h1>

          <p className="entrance-3 text-[17px] md:text-[19px] leading-[1.6] text-[var(--text-secondary)] mb-9 max-w-[460px]">
            Praava reduces the time lawyers spend searching and recreating documents. 
            <strong className="font-bold text-[var(--text-primary)] ml-1">
              Draft faster with perfect accuracy.
            </strong>
          </p>

          <div className="entrance-4 flex flex-col gap-6 mb-8">
            <div className="flex flex-wrap items-center gap-4">
              <button className="group relative overflow-hidden flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg)] font-space font-medium text-[15px] tracking-tight transition-all duration-300 hover:scale-[1.02] shadow-[0_4px_12px_rgba(245,158,11,0.2)] dark:hover:shadow-[0_4px_20px_rgba(245,158,11,0.3)] active:scale-[0.98]">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 dark:via-black/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                Start Free Trial
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300 text-[var(--accent-gold)]" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:gap-5 text-[11px] font-space font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">
              <span className="flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors">
                <ShieldCheck size={14} className="text-[#22c55e]" /> SOC2 Ready
              </span>
              <span className="w-1 h-1 rounded-full bg-[var(--text-tertiary)]/30" />
              <span className="flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors">
                <Cpu size={14} className="text-[var(--accent-gold)]" /> AI Drafting
              </span>
              <span className="w-1 h-1 rounded-full bg-[var(--text-tertiary)]/30 hidden sm:block" />
              <span className="hidden sm:flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors">
                <Lock size={14} className="text-[var(--text-tertiary)]" /> Enterprise
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — The Reference Match Cascade */}
        <div className="relative hidden lg:flex items-center justify-center" style={{ height: "600px" }} aria-hidden="true">
          
          <div className="relative w-full h-full max-w-[650px] flex items-center justify-center">
            
            {/* The Revolving Laser Frame (Perfect Circle) */}
            <div className="absolute top-[50%] left-[50%] w-[520px] h-[520px] translate-x-[-260px] translate-y-[-240px] z-0 pointer-events-none rounded-full p-[1px] overflow-hidden">
              <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_340deg,var(--accent-gold)_360deg)] animate-[spin_4s_linear_infinite]" />
              <div className="absolute inset-[1px] rounded-full bg-[var(--bg)]" />
            </div>

            {/* Top Right: Billing (Blue) */}
            <motion.div className="absolute inset-0 pointer-events-none" style={{ x: parallaxShift3X, y: parallaxShift3Y, zIndex: 10 }}>
              <div className="absolute top-[25%] left-[55%] card-entrance-2 pointer-events-auto">
                <FloatingCard
                  variant="blue"
                  icon={<Receipt size={20} />}
                  label="Billing"
                  contextualData="$14,200 pending · 3 invoices sent"
                  rotation={8}
                  animClass="animate-float-a"
                />
              </div>
            </motion.div>

            {/* Middle: Notification */}
            <motion.div className="absolute inset-0 pointer-events-none" style={{ x: parallaxShift2X, y: parallaxShift2Y, zIndex: 20 }}>
              <div className="absolute top-[50%] left-[35%] card-entrance-3 pointer-events-auto">
                <FloatingCard.Notification
                  avatarImage="👨🏽‍💼"
                  senderName="John Doe - Portal"
                  channelLabel="Client"
                  message="Hey! Could you please review a document for me?"
                  matterTag="#MAT-2233"
                  timeAgo="2 hr ago"
                  rotation={-2}
                  animClass="animate-float-b"
                />
              </div>
            </motion.div>

            {/* Bottom Left: Matters (Orange) */}
            <motion.div className="absolute inset-0 pointer-events-none" style={{ x: parallaxShift1X, y: parallaxShift1Y, zIndex: 30 }}>
              <div className="absolute top-[55%] left-[5%] card-entrance-1 pointer-events-auto">
                <FloatingCard
                  variant="orange"
                  icon={<Gavel size={20} />}
                  label="Matters"
                  contextualData="4 Active Cases · 1 Awaiting Signature"
                  rotation={-12}
                  animClass="animate-float-c"
                />
              </div>
              
              {/* Bottom Center: Tasks (Dark) */}
              <div className="absolute top-[80%] left-[25%] card-entrance-5 pointer-events-auto">
                <FloatingCard
                  variant="teal"
                  icon={<CheckSquare size={20} />}
                  label="Tasks"
                  contextualData="8/12 Tasks Completed"
                  rotation={-2}
                  animClass="animate-float-a"
                />
              </div>

              {/* Bottom Right: Documents (Dark) */}
              <div className="absolute top-[85%] left-[65%] card-entrance-4">
                <FloatingCard
                  variant="dark"
                  icon={<FileText size={20} className="text-[#E86E25]" />}
                  label="Documents"
                  contextualData="Recent: NDA_Acme_Corp.pdf"
                  rotation={-5}
                  animClass="animate-float-d"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* MOBILE FALLBACK */}
        <div className="flex lg:hidden flex-col gap-4 mt-2">
          <FloatingCard variant="blue" icon={<Receipt size={16} />} label="Billing" rotation={0} animClass="" className="justify-center w-full" />
          <FloatingCard variant="orange" icon={<Gavel size={16} />} label="Matters" rotation={0} animClass="" className="justify-center w-full" />
          <FloatingCard.Notification avatarImage="👨🏽‍💼" senderName="John Doe" channelLabel="Client" message="Review document?" matterTag="#MAT" timeAgo="2h" rotation={0} animClass="" />
        </div>
      </div>
    </section>
  );
}
