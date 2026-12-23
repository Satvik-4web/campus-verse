import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Sparkles,
  Layers,
  Wrench,
  Rocket,
  Cpu,
  GraduationCap,
  Users,
  Compass,
  Mail,
  Building2,
  ChevronRight,
  ArrowRight,
  Activity,
  Award,
  Zap,
} from 'lucide-react';
import InteractiveBackground from '../../components/dashboard/InteractiveBackground';
import { ELC_INFO } from '../../data/elc';

const EASE = [0.16, 1, 0.3, 1];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.06, ease: EASE },
  }),
};

const PILLAR_ICONS = [Layers, Users, Wrench, Rocket];
const STAT_ICONS = [Layers, Cpu, Rocket, Zap];

const HudCorners = ({ color = 'border-sky-400/25' }) => (
  <>
    <span className={`pointer-events-none absolute left-3 top-3 hidden h-3 w-3 rounded-tl-[3px] border-l border-t sm:block ${color}`} />
    <span className={`pointer-events-none absolute right-3 top-3 hidden h-3 w-3 rounded-tr-[3px] border-r border-t sm:block ${color}`} />
    <span className={`pointer-events-none absolute bottom-3 left-3 hidden h-3 w-3 rounded-bl-[3px] border-b border-l sm:block ${color}`} />
    <span className={`pointer-events-none absolute bottom-3 right-3 hidden h-3 w-3 rounded-br-[3px] border-b border-r sm:block ${color}`} />
  </>
);

export const AboutElcPage = () => {
  const navigate = useNavigate();
  const [activeLabFilter, setActiveLabFilter] = useState('All');

  const labCategories = ['All', ...ELC_INFO.labs.map((l) => l.badge)];
  const visibleLabs =
    activeLabFilter === 'All'
      ? ELC_INFO.labs
      : ELC_INFO.labs.filter((l) => l.badge === activeLabFilter);

  return (
    <div className="relative w-screen min-h-screen text-white font-sans overflow-x-hidden selection:bg-sky-500/30">
      <InteractiveBackground />

      {/* Top Header Bar */}
      <header className="relative z-20 mx-auto w-full max-w-[1400px] px-6 pb-4 pt-7 sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={() => navigate(-1)}
              type="button"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-white/75 backdrop-blur-xl transition-all hover:border-sky-400/40 hover:bg-white/10 hover:text-white cursor-pointer active:scale-95"
            >
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Back</span>
            </button>

            <div className="h-5 w-px bg-white/10 hidden sm:block" />

            {/* Breadcrumbs */}
            <nav className="hidden sm:flex items-center gap-2 whitespace-nowrap text-[10px] uppercase tracking-[0.2em] text-white/40">
              <Link to="/" state={{ openHub: true }} className="hover:text-sky-300 transition-colors">Campus Verse</Link>
              <span className="text-white/20">/</span>
              <Link to="/dashboard" className="hover:text-sky-300 transition-colors">Dashboard</Link>
              <span className="text-white/20">/</span>
              <span className="text-sky-400 font-semibold">About ELC</span>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/faculty"
              className="hidden md:inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/75 backdrop-blur-xl transition-all hover:border-sky-400/40 hover:text-white"
            >
              <GraduationCap size={14} className="text-sky-400" />
              <span>Faculty Directory</span>
            </Link>

            <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-sky-500/25 bg-sky-950/40 px-4 py-2 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-sky-200">ELC Core Node</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-24 pt-3 sm:px-10">

        {/* ===================== HERO SECTION ===================== */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="relative overflow-hidden rounded-[2rem] border border-sky-400/20 bg-gradient-to-b from-[#0a162e]/85 via-[#060d1e]/85 to-[#040814]/90 p-7 sm:p-11 lg:p-14 backdrop-blur-2xl shadow-[0_30px_90px_-25px_rgba(14,165,233,0.22),inset_0_1px_0_0_rgba(255,255,255,0.08)]"
        >
          {/* Top hairline highlight & dot grid */}
          <span className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent" />
          <span
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(56,189,248,0.12) 1px, transparent 0)',
              backgroundSize: '24px 24px',
              maskImage: 'radial-gradient(ellipse at 70% 30%, black 10%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 70% 30%, black 10%, transparent 75%)',
            }}
          />
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-500/15 blur-[100px]" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-blue-600/10 blur-[90px]" />
          <HudCorners />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-3xl">
              {/* Institution Pill */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/30 bg-sky-950/70 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                <Sparkles size={12} className="text-sky-400" />
                <span>Thapar Institute of Engineering & Technology</span>
              </div>

              {/* Title */}
              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-light tracking-tight leading-[1.04] text-white">
                EXPERIENTIAL{' '}
                <span className="block sm:inline font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-cyan-300 drop-shadow-[0_0_28px_rgba(56,189,248,0.45)]">
                  LEARNING CENTRE
                </span>
              </h1>

              {/* Tagline */}
              <p className="mt-4 text-base sm:text-lg font-medium text-sky-100/90 tracking-wide">
                {ELC_INFO.tagline}
              </p>

              {/* Description */}
              <p className="mt-3 text-sm sm:text-[15px] font-light text-slate-300/85 leading-relaxed max-w-2xl">
                {ELC_INFO.description}
              </p>

              {/* Quick Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/dashboard"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl border border-sky-400/60 bg-gradient-to-r from-sky-500/25 to-blue-600/30 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_28px_rgba(56,189,248,0.35)] backdrop-blur-xl transition-all hover:border-sky-300 hover:shadow-[0_0_40px_rgba(56,189,248,0.6)] cursor-pointer active:scale-95"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span>Explore Student Projects</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/faculty"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white/85 backdrop-blur-xl transition-all hover:border-sky-400/40 hover:bg-white/10 hover:text-white cursor-pointer active:scale-95"
                >
                  <Users size={14} className="text-sky-400" />
                  <span>Meet Faculty Mentors</span>
                </Link>
              </div>
            </div>

            {/* Right Plinth: Spatial ELC Crest & Live Hub Card */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-6 backdrop-blur-xl lg:w-[320px] shrink-0 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)]">
              <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent" />

              <div className="flex items-center justify-between">
                <img
                  src="./thapar-logo-transparent.png"
                  alt="TIET Logo"
                  className="h-10 w-auto object-contain opacity-95"
                />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-950/50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-emerald-300">
                  <Activity size={10} />
                  Active Hub
                </span>
              </div>

              <div className="my-6 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#040a18]/70 py-6 px-4 text-center">
                <div className="text-4xl font-black tracking-[0.28em] pl-[0.28em] text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-white to-blue-400 drop-shadow-[0_0_20px_rgba(56,189,248,0.45)]">
                  ELC
                </div>
                <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-sky-300/80">
                  TIET • Patiala Campus
                </div>
                <div className="mt-1 text-[10px] text-slate-400 font-light">
                  Innovation & Prototyping Core
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-center">
                <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                  <div className="text-sm font-bold text-sky-300">6 Labs</div>
                  <div className="text-[9px] uppercase tracking-wider text-slate-400">Specialized</div>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                  <div className="text-sm font-bold text-sky-300">30+</div>
                  <div className="text-[9px] uppercase tracking-wider text-slate-400">Mentors</div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ===================== METRICS STRIP ===================== */}
        <section className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ELC_INFO.stats.map((stat, i) => {
            const StatIcon = STAT_ICONS[i % STAT_ICONS.length];
            return (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeInUp}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-5 sm:p-6 backdrop-blur-xl transition-all duration-300 hover:border-sky-400/40 hover:-translate-y-1 hover:shadow-[0_15px_35px_-12px_rgba(56,189,248,0.2)]"
              >
                <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-2">
                  <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
                    {stat.value}
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-500/10 text-sky-300/80">
                    <StatIcon size={15} />
                  </span>
                </div>
                <div className="mt-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  {stat.label}
                </div>
                <div className="mt-1 text-[11px] sm:text-xs text-slate-400 font-light leading-relaxed">
                  {stat.detail}
                </div>
              </motion.div>
            );
          })}
        </section>

        {/* ===================== THE 4 PILLARS OF ELC ===================== */}
        <section className="mt-20">
          <div className="flex flex-col items-center text-center mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-950/60 px-4 py-1.5 text-[9px] font-bold uppercase tracking-[0.28em] text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
              <Award size={11} className="text-sky-400" />
              Pedagogical Framework
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              The Four Pillars of ELC
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-xl font-light">
              Transforming conventional engineering education into immersive, prototype-driven mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {ELC_INFO.pillars.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.number}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeInUp}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.055] to-white/[0.015] p-7 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-sky-400/40 hover:shadow-[0_20px_45px_-18px_rgba(56,189,248,0.2)]"
                >
                  <span className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />
                  <HudCorners color="border-white/10 group-hover:border-sky-400/40 transition-colors" />

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-300 group-hover:scale-110 group-hover:bg-sky-500/20 transition-all duration-300">
                        <Icon size={18} />
                      </div>
                      <span className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
                        Pillar {pillar.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                    {pillar.title}
                  </h3>
                  <div className="mt-1 text-[11px] font-semibold text-sky-300/80 uppercase tracking-wider">
                    {pillar.headline}
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ===================== INNOVATION LABORATORIES ===================== */}
        <section className="mt-20">
          <div className="flex flex-col items-center text-center mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-950/60 px-4 py-1.5 text-[9px] font-bold uppercase tracking-[0.28em] text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
              <Building2 size={11} className="text-sky-400" />
              State-of-the-Art Infrastructure
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Specialized Innovation Laboratories
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-xl font-light">
              World-class bays equipped for fabrication, robotics, IoT, automotive engineering, and spatial computing.
            </p>
          </div>

          {/* Interactive Lab Filter Pills */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
            {labCategories.map((cat) => {
              const active = activeLabFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveLabFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] transition-all cursor-pointer ${
                    active
                      ? 'border border-sky-400 bg-sky-500/20 text-white shadow-[0_0_18px_rgba(56,189,248,0.35)]'
                      : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {visibleLabs.map((lab, i) => (
              <motion.div
                key={lab.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeInUp}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.045] to-white/[0.01] p-6 backdrop-blur-xl transition-all duration-300 hover:border-sky-400/40 hover:-translate-y-1 hover:shadow-[0_18px_40px_-15px_rgba(56,189,248,0.2)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-sky-400/30 bg-sky-950/60 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-sky-300">
                      {lab.badge}
                    </span>
                    <Cpu size={15} className="text-white/30 group-hover:text-sky-300 transition-colors" />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                    {lab.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-300 font-light leading-relaxed">
                    {lab.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                  {lab.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-white/5 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-white/70 font-mono"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ===================== ACADEMIC LEADERSHIP ===================== */}
        <section className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-950/60 px-4 py-1.5 text-[9px] font-bold uppercase tracking-[0.28em] text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                <Users size={11} className="text-sky-400" />
                Mentorship & Guidance
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">
                ELC Academic Leadership
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-xl font-light">
                Visionary leadership steering experiential learning, venture incubation, and multi-disciplinary engineering.
              </p>
            </div>

            <Link
              to="/faculty"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white hover:border-sky-400/50 hover:bg-white/10 transition-all self-start sm:self-auto cursor-pointer"
            >
              <span>View All 30+ Faculty</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ELC_INFO.leadership.map((leader, i) => {
              const initials = leader.name
                .replace(/^(Prof\.|Dr\.)\s*/i, '')
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2);

              return (
                <motion.div
                  key={leader.name}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeInUp}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 backdrop-blur-xl transition-all duration-300 hover:border-sky-400/40"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-sky-400/25 bg-sky-950/60 text-sm font-bold text-sky-300">
                      <span>{initials}</span>
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="absolute inset-0 h-full w-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-500"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                        {leader.name}
                      </h3>
                      <div className="text-xs font-semibold text-sky-400 mt-0.5">
                        {leader.role}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                    <a
                      href={`mailto:${leader.email}`}
                      className="inline-flex items-center gap-1.5 text-[11px] text-white/55 hover:text-white transition-colors"
                    >
                      <Mail size={12} className="text-sky-400" />
                      <span>{leader.email}</span>
                    </a>
                    <span className="text-[9px] uppercase tracking-wider text-white/30 font-medium">TIET</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ===================== FOOTER CALL TO ACTION ===================== */}
        <section className="mt-20 relative overflow-hidden rounded-3xl border border-sky-400/20 bg-gradient-to-r from-[#091630]/80 via-[#071022]/85 to-[#091630]/80 p-8 sm:p-12 text-center backdrop-blur-2xl">
          <span className="pointer-events-none absolute inset-x-20 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Experience ELC Live in Virtual Reality
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Walk through the ELC labs, inspect student-built prototypes in 3D, and interact with the physical kiosk directly on campus.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full border border-sky-400 bg-sky-500/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(56,189,248,0.45)] transition-all hover:bg-sky-500/40 hover:shadow-[0_0_40px_rgba(56,189,248,0.7)] active:scale-95 cursor-pointer"
              >
                <span>Browse ELC Projects</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/"
                state={{ openHub: true }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white/80 backdrop-blur-xl transition-all hover:border-white/30 hover:bg-white/10 hover:text-white active:scale-95 cursor-pointer"
              >
                <Compass size={14} />
                <span>Return to Hub</span>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default AboutElcPage;
