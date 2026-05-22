"use client";
// components/FloatingCard.tsx

import { ReactNode, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────
   Types & Variants
───────────────────────────────────────────── */
export type CardVariant = "blue" | "orange" | "dark" | "teal" | "notification";

interface FloatingCardProps {
  variant?: CardVariant;
  rotation?: number;
  icon: ReactNode;
  label: string;
  contextualData?: string;
  className?: string;
  animClass?: string;
}

/* ─────────────────────────────────────────────
   Glassmorphism Styles (Adaptive for Light/Dark)
───────────────────────────────────────────── */
const variantStyles: Record<CardVariant, string> = {
  blue: [
    "bg-white/40 dark:bg-black/40 backdrop-blur-xl",
    "border border-black/10 dark:border-white/10 hover:border-[var(--accent-gold)] dark:hover:border-[var(--accent-gold)]",
    "text-[var(--text-primary)]",
  ].join(" "),

  orange: [
    "bg-white/40 dark:bg-black/40 backdrop-blur-xl",
    "border border-black/10 dark:border-white/10 hover:border-[var(--accent-gold)] dark:hover:border-[var(--accent-gold)]",
    "text-[var(--text-primary)]",
  ].join(" "),

  dark: [
    "bg-white/40 dark:bg-black/40 backdrop-blur-xl",
    "border border-black/10 dark:border-white/10 hover:border-[var(--accent-gold)] dark:hover:border-[var(--accent-gold)]",
    "text-[var(--text-primary)]",
  ].join(" "),

  teal: [
    "bg-white/40 dark:bg-black/40 backdrop-blur-xl",
    "border border-black/10 dark:border-white/10 hover:border-[var(--accent-gold)] dark:hover:border-[var(--accent-gold)]",
    "text-[var(--text-primary)]",
  ].join(" "),

  notification: [
    "bg-white/60 dark:bg-black/60 backdrop-blur-2xl",
    "border border-black/10 dark:border-white/10 hover:border-[var(--accent-gold)] dark:hover:border-[var(--accent-gold)]",
    "text-[var(--text-primary)]",
  ].join(" "),
};

/* ─────────────────────────────────────────────
   Interactive Base Wrapper
───────────────────────────────────────────── */
function InteractiveWrapper({
  children,
  rotation,
  animClass,
  className,
  onHoverChange,
}: {
  children: ReactNode;
  rotation: number;
  animClass: string;
  className?: string;
  onHoverChange?: (hovered: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={cn("absolute cursor-grab active:cursor-grabbing", animClass, className)}
      style={{
        rotate: rotation,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      drag
      dragSnapToOrigin
      dragElastic={0.2}
      whileDrag={{ scale: 1.05, zIndex: 50, cursor: "grabbing" }}
      whileHover={{ scale: 1.05, zIndex: 40 }}
      onPointerEnter={() => onHoverChange?.(true)}
      onPointerLeave={() => {
        onHoverChange?.(false);
        handleMouseLeave();
      }}
      onMouseMove={handleMouseMove}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   FloatingCard — Glassmorphism Match
───────────────────────────────────────────── */
export function FloatingCard({
  variant = "dark",
  rotation = 0,
  icon,
  label,
  contextualData,
  className,
  animClass = "animate-float-a",
}: FloatingCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <InteractiveWrapper 
      rotation={rotation} 
      animClass={animClass} 
      className={className}
      onHoverChange={setIsHovered}
    >
      <motion.div
        layout
        className={cn(
          "relative overflow-hidden flex flex-col justify-center px-6 py-4 rounded-3xl",
          "transition-all duration-300 min-w-[240px] shadow-lg hover:shadow-[0_10px_40px_rgba(245,158,11,0.3)]",
          variantStyles[variant]
        )}
      >
        <motion.div layout className="flex items-center gap-4 w-full">
          <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 text-[var(--accent-gold)]">
            {icon}
          </span>
          <span className="font-space text-[18px] font-bold tracking-tight whitespace-nowrap leading-none flex-1 text-left">
            {label}
          </span>
        </motion.div>

        {contextualData && (
          <div 
            className="grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" 
            style={{ 
              gridTemplateRows: isHovered ? "1fr" : "0fr", 
              opacity: isHovered ? 1 : 0,
              marginTop: isHovered ? "12px" : "0px"
            }}
          >
            <div className="overflow-hidden">
              <motion.div layout className="pt-3 border-t border-black/10 dark:border-white/10">
                <p className="font-space text-[13px] font-medium text-[var(--text-secondary)] leading-tight">
                  {contextualData}
                </p>
              </motion.div>
            </div>
          </div>
        )}
      </motion.div>
    </InteractiveWrapper>
  );
}

/* ─────────────────────────────────────────────
   FloatingCard.Notification — Glassmorphism
───────────────────────────────────────────── */
interface NotificationCardProps {
  avatarImage?: string; 
  senderName: string;
  channelLabel: string;
  message: string;
  matterTag: string;
  timeAgo: string;
  rotation?: number;
  className?: string;
  animClass?: string;
}

FloatingCard.Notification = function NotificationCard({
  avatarImage = "👨🏽‍💼",
  senderName,
  channelLabel,
  message,
  matterTag,
  timeAgo,
  rotation = 0,
  className,
  animClass = "animate-float-b",
}: NotificationCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <InteractiveWrapper 
      rotation={rotation} 
      animClass={animClass} 
      className={className}
      onHoverChange={setIsHovered}
    >
      <motion.div
        layout
        className={cn(
          "relative flex items-center gap-4 pl-3 pr-6 py-4 rounded-3xl min-w-[340px]",
          "transition-all duration-300 shadow-lg hover:shadow-[0_10px_40px_rgba(245,158,11,0.3)]",
          variantStyles.notification
        )}
      >
        <div className="w-1 self-stretch rounded-full bg-[var(--accent-gold)] flex-shrink-0" />

        <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center bg-black/5 dark:bg-white/5 text-xl shadow-sm border border-black/10 dark:border-white/10">
          {avatarImage}
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-space text-[14px] font-bold truncate leading-tight text-[var(--text-primary)]">
            {senderName}
            <span className="text-[var(--text-secondary)] font-medium"> - {channelLabel}</span>
          </p>
          <p className="font-space text-[12px] text-[var(--text-secondary)] mt-1 leading-tight line-clamp-2">
            {message}
          </p>
          
          <div 
            className="grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" 
            style={{ 
              gridTemplateRows: isHovered ? "1fr" : "0fr", 
              opacity: isHovered ? 1 : 0 
            }}
          >
             <div className="overflow-hidden">
                <p className="font-space text-[11px] mt-2 text-[var(--accent-gold)] font-bold tracking-wide uppercase">
                  {matterTag} · {timeAgo}
                </p>
             </div>
          </div>
        </div>
      </motion.div>
    </InteractiveWrapper>
  );
};

export default FloatingCard;
