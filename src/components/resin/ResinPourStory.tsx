import { FC, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Palette, MessageCircleHeart, Droplets, PackageCheck } from "lucide-react";
import { useReducedEffects } from "../../hooks/useReducedEffects";
import SectionHeading from "../SectionHeading";
import GlassCard from "../GlassCard";

const steps = [
  {
    icon: Palette,
    title: "Choose design",
    desc: "Pick a style or share your vision. We help you shape the perfect piece.",
  },
  {
    icon: MessageCircleHeart,
    title: "Share details",
    desc: "Send names, photos, flowers or colors — every detail makes it yours.",
  },
  {
    icon: Droplets,
    title: "Pour & cure",
    desc: "Hand-poured in premium resin, then cured with patience for a crystal finish.",
  },
  {
    icon: PackageCheck,
    title: "Delivered",
    desc: "Carefully packed and delivered to your door, ready to be cherished.",
  },
];

/**
 * Simplified pinned "Pour & Cure" story.
 * Desktop: sticky scene driven by scroll progress across 4 steps.
 * Mobile/reduced: stacked cards with fade-up.
 */
const ResinPourStory: FC = () => {
  const reduced = useReducedEffects();
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 });

  // Scene opacities (crossfade across 4 segments)
  const s1 = useTransform(p, [0, 0.12, 0.25, 0.33], [1, 1, 0.2, 0]);
  const s2 = useTransform(p, [0.2, 0.33, 0.5, 0.58], [0, 1, 1, 0]);
  const s3 = useTransform(p, [0.45, 0.58, 0.75, 0.83], [0, 1, 1, 0]);
  const s4 = useTransform(p, [0.72, 0.83, 1], [0, 1, 1]);

  // Scene 1: drops fall
  const drop1Y = useTransform(p, [0, 0.18], [-60, 90]);
  const drop2Y = useTransform(p, [0.04, 0.22], [-80, 105]);
  const drop3Y = useTransform(p, [0.08, 0.26], [-70, 80]);
  const rippleScale = useTransform(p, [0.16, 0.3], [0.2, 1.2]);
  const rippleRx = useTransform(rippleScale, (s) => 40 * s);
  const rippleRy = useTransform(rippleScale, (s) => 10 * s);
  const rippleOpacity = useTransform(p, [0.16, 0.22, 0.32], [0, 0.6, 0]);

  // Scene 2: swirl rotation / blend
  const swirlRotate = useTransform(p, [0.25, 0.58], [0, 220]);
  const swirlScale = useTransform(p, [0.25, 0.4, 0.58], [0.85, 1, 0.95]);
  const mixBlend = useTransform(p, [0.33, 0.55], [0, 1]);

  // Scene 3: pour into mold (liquid level rises)
  const pourStreamH = useTransform(p, [0.5, 0.62, 0.78], [0, 120, 0]);
  const moldFill = useTransform(p, [0.55, 0.78], [100, 28]); // y in 100-high viewbox
  const moldWave = useTransform(p, [0.58, 0.78], [4, 1]);
  const moldWaveD = useTransform([moldFill, moldWave], ([y, a]: number[]) => {
    const yy = y as number;
    const aa = a as number;
    return `M40 ${yy} Q90 ${yy - aa} 130 ${yy} T220 ${yy - aa * 0.5} V260 H40 Z`;
  });
  const moldHighlightY = useTransform(moldFill, (y) => (y as number) + 18);

  // Scene 4: cure/shine
  const glossX = useTransform(p, [0.8, 0.95], [-120, 220]);
  const curedOpacity = useTransform(p, [0.78, 0.86], [0, 1]);
  const sparkle = useTransform(p, [0.84, 0.92, 1], [0, 1, 0.6]);

  if (reduced) {
    return (
      <section id="process" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-alt)]/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            kicker="How it works"
            title={<>From your idea to a <span className="text-brand-primary italic">timeless</span> keepsake</>}
            description="A simple, personal process — we bring your vision to life with care at every step."
          />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <GlassCard className="p-7 h-full text-center">
                  <div className="relative mx-auto w-16 h-16 rounded-full bg-[linear-gradient(135deg,rgba(15,91,87,0.12),rgba(201,162,75,0.18))] border border-[rgba(201,162,75,0.35)] flex items-center justify-center text-brand-primary mb-5">
                    <step.icon size={26} strokeWidth={1.6} />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-brand-accent text-[#102321] text-xs font-bold flex items-center justify-center shadow-sm">{idx + 1}</span>
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-brand-text mb-2">{step.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{step.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="process" ref={wrapRef} className="relative bg-[var(--bg-alt)]/60" style={{ minHeight: "300vh" }}>
      <div className="sticky top-0 min-h-screen flex items-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-10 lg:mb-12">
            <SectionHeading
              kicker="How it works"
              title={<>From your idea to a <span className="text-brand-primary italic">timeless</span> keepsake</>}
              description="Scroll to watch the journey — from pigment to a finished, hand-poured piece."
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Left: steps */}
            <div className="space-y-5">
              {steps.map((step, idx) => (
                <StepRow key={step.title} step={step} index={idx} progress={p} />
              ))}

              {/* progress rail */}
              <div className="flex items-center gap-3 pt-4 pl-1">
                {steps.map((_, i) => (
                  <ProgressDot key={i} index={i} progress={p} />
                ))}
                <span className="ml-2 text-xs text-brand-muted tracking-wide uppercase">Scroll to pour</span>
              </div>
            </div>

            {/* Right: visual scene */}
            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="glass-card relative aspect-[4/4.5] sm:aspect-[4/4.2] overflow-hidden flex items-center justify-center">
                {/* Scene 1: Choose design - drops falling into cup */}
                <motion.div style={{ opacity: s1 }} className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 260 300" className="w-[78%] h-[78%]">
                    <defs>
                      <linearGradient id="cupG" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
                      </linearGradient>
                    </defs>
                    {/* drops */}
                    <motion.ellipse cx="110" cy={drop1Y as any} rx="10" ry="14" fill="#2BB5AA" />
                    <motion.ellipse cx="140" cy={drop2Y as any} rx="8" ry="11" fill="#C9A24B" />
                    <motion.ellipse cx="125" cy={drop3Y as any} rx="7" ry="10" fill="#E3C275" />
                    {/* ripple */}
                    <motion.ellipse cx="130" cy="170" rx={rippleRx as any} ry={rippleRy as any} fill="none" stroke="#2BB5AA" strokeWidth="2" style={{ opacity: rippleOpacity }} />
                    {/* cup */}
                    <path d="M85 120 L95 240 Q130 265 165 240 L175 120 Z" fill="url(#cupG)" stroke="rgba(201,162,75,0.55)" strokeWidth="2" />
                    <ellipse cx="130" cy="120" rx="45" ry="10" fill="rgba(255,255,255,0.35)" stroke="rgba(201,162,75,0.55)" strokeWidth="2" />
                    {/* liquid base */}
                    <path d="M96 200 Q130 220 164 200 L165 238 Q130 260 95 238 Z" fill="#0F5B57" fillOpacity="0.25" />
                    <text x="130" y="286" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.55" fontFamily="Poppins, sans-serif">pigments chosen</text>
                  </svg>
                </motion.div>

                {/* Scene 2: Mix - swirling colors */}
                <motion.div style={{ opacity: s2 }} className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-[72%] aspect-square">
                    <motion.div style={{ rotate: swirlRotate, scale: swirlScale }} className="absolute inset-0 rounded-full overflow-hidden border border-[var(--border)] bg-[rgba(247,244,238,0.4)]">
                      <div className="absolute inset-0" style={{ background: "conic-gradient(from 0deg, #0F5B57, #2BB5AA, #F7F4EE, #C9A24B, #E3C275, #0F5B57)", filter: "blur(2px)" }} />
                      <motion.div className="absolute inset-[12%] rounded-full" style={{ background: "conic-gradient(from 120deg, #2BB5AA, #C9A24B, #F7F4EE, #0F5B57, #E3C275, #2BB5AA)", opacity: mixBlend, filter: "blur(8px)" }} />
                      <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.55), transparent 45%)" }} />
                    </motion.div>
                    <div className="absolute -bottom-8 left-0 right-0 text-center text-[11px] text-brand-muted" style={{ fontFamily: "Poppins, sans-serif" }}>swirling & blending</div>
                  </div>
                </motion.div>

                {/* Scene 3: Pour into mold */}
                <motion.div style={{ opacity: s3 }} className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 260 300" className="w-[82%] h-[82%]">
                    <defs>
                      <clipPath id="moldClip">
                        <path d="M55 150 Q60 130 90 128 L170 128 Q200 130 205 150 L200 220 Q170 245 130 248 Q90 245 60 220 Z" />
                      </clipPath>
                      <linearGradient id="moldFillG" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#2BB5AA" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#0F5B57" stopOpacity="0.95" />
                      </linearGradient>
                    </defs>
                    {/* pouring stream */}
                    <motion.rect x="127" y="70" width="6" rx="3" fill="url(#pour-stream)" style={{ height: pourStreamH }} />
                    {/* mold */}
                    <path d="M55 150 Q60 130 90 128 L170 128 Q200 130 205 150 L200 220 Q170 245 130 248 Q90 245 60 220 Z" fill="rgba(255,255,255,0.25)" stroke="rgba(201,162,75,0.7)" strokeWidth="2.2" />
                    <g clipPath="url(#moldClip)">
                      <motion.rect x="40" y={moldFill as any} width="180" height="200" fill="url(#moldFillG)" />
                      <motion.path d={moldWaveD as any} fill="#5fd4ca" fillOpacity="0.35" />
                      <motion.ellipse cx="100" cy={moldHighlightY as any} rx="18" ry="3" fill="#E3C275" fillOpacity="0.35" />
                    </g>
                    <text x="130" y="286" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.55" fontFamily="Poppins, sans-serif">pouring into mold</text>
                  </svg>
                </motion.div>

                {/* Scene 4: Cured / delivered */}
                <motion.div style={{ opacity: s4 }} className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="relative w-full max-w-[320px] aspect-square">
                    <div className="absolute inset-0 rounded-[28px] border border-[var(--border)] overflow-hidden bg-[var(--bg)] shadow-glass">
                      <img src="/logo1.jpg" alt="Finished resin art piece" className="w-full h-full object-cover" />
                      <motion.div className="absolute inset-0 bg-gradient-to-tr from-[#0F5B57]/20 via-transparent to-[#E3C275]/20" style={{ opacity: curedOpacity }} />
                      {/* gloss sweep */}
                      <motion.div
                        className="absolute top-0 bottom-0 w-24"
                        style={{
                          x: glossX,
                          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
                          skewX: -18,
                        }}
                      />
                      {/* sparkles */}
                      <motion.div style={{ opacity: sparkle }} className="absolute inset-0 pointer-events-none">
                        {[[20,25],[75,20],[70,70],[30,75],[50,45]].map(([l,t],i) => (
                          <span key={i} className="absolute w-2 h-2 rounded-full bg-[#E3C275]" style={{ left: `${l}%`, top: `${t}%`, boxShadow: "0 0 10px rgba(227,194,117,0.9)" }} />
                        ))}
                      </motion.div>
                    </div>
                    <motion.div style={{ opacity: curedOpacity }} className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[rgba(247,244,238,0.92)] border border-[var(--border)] text-xs font-semibold text-brand-primary shadow-sm">
                      Cured & ready ✨
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

function StepRow({ step, index, progress }: { step: typeof steps[number]; index: number; progress: any }) {
  // compute active state via transform
  const opacity = useTransform(progress, (v: number) => {
    const current = v < 0.28 ? 0 : v < 0.53 ? 1 : v < 0.8 ? 2 : 3;
    return current === index ? 1 : 0.45;
  });
  const x = useTransform(progress, (v: number) => {
    const current = v < 0.28 ? 0 : v < 0.53 ? 1 : v < 0.8 ? 2 : 3;
    return current === index ? 0 : -6;
  });
  const scale = useTransform(progress, (v: number) => {
    const current = v < 0.28 ? 0 : v < 0.53 ? 1 : v < 0.8 ? 2 : 3;
    return current === index ? 1 : 0.985;
  });
  const Icon = step.icon;
  return (
    <motion.div style={{ opacity, x, scale }} className="flex gap-4 items-start p-4 sm:p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/70 backdrop-blur-sm">
      <div className="relative shrink-0 w-12 h-12 rounded-full bg-[linear-gradient(135deg,rgba(15,91,87,0.12),rgba(201,162,75,0.18))] border border-[rgba(201,162,75,0.35)] flex items-center justify-center text-brand-primary">
        <Icon size={22} strokeWidth={1.6} />
        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-brand-accent text-[#102321] text-[10px] font-bold flex items-center justify-center">{index + 1}</span>
      </div>
      <div>
        <h3 className="font-playfair text-xl font-semibold text-brand-text">{step.title}</h3>
        <p className="text-sm text-brand-muted leading-relaxed mt-1">{step.desc}</p>
      </div>
    </motion.div>
  );
}

function ProgressDot({ index, progress }: { index: number; progress: any }) {
  const scale = useTransform(progress, (v: number) => {
    const current = v < 0.28 ? 0 : v < 0.53 ? 1 : v < 0.8 ? 2 : 3;
    return current === index ? 1.4 : 1;
  });
  const bg = useTransform(progress, (v: number) => {
    const current = v < 0.28 ? 0 : v < 0.53 ? 1 : v < 0.8 ? 2 : 3;
    return current >= index ? "#C9A24B" : "rgba(16,35,33,0.18)";
  });
  return <motion.span style={{ scale, backgroundColor: bg }} className="block w-2.5 h-2.5 rounded-full transition-colors" />;
}

export default ResinPourStory;
