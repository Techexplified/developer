import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cloud,
  GitBranch,
  Globe,
  Menu,
  X,
  Terminal,
  FileText,
  Cpu,
  HardDrive,
  Clock,
  Shield,
  Zap,
  Rocket,
  Server,
  Sparkles,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
} from 'lucide-react';

// Base brand color + darker version
const PRIMARY_BASE = '#23b5b5';
const PRIMARY_COLOR = '#1b8f8f'; // darker version used everywhere
const BG_HEX = '#041012';

// ---------- SHARED SMALL COMPONENTS ----------

const PrimaryButton = ({ children, className = '', ...props }) => (
  <motion.button
    whileHover={{ scale: 1.03, boxShadow: `0 0 24px ${PRIMARY_COLOR}70` }}
    whileTap={{ scale: 0.97 }}
    className={`px-5 py-2.5 rounded-lg font-semibold text-gray-950 shadow-md transition ${className}`}
    style={{ backgroundColor: PRIMARY_COLOR }}
    {...props}
  >
    {children}
  </motion.button>
);

const GhostButton = ({ children, className = '', ...props }) => (
  <motion.button
    whileHover={{ scale: 1.03, borderColor: PRIMARY_COLOR }}
    whileTap={{ scale: 0.97 }}
    className={`px-5 py-2.5 rounded-lg font-semibold border border-gray-700 text-gray-200 bg-white/5 backdrop-blur-sm transition ${className}`}
    {...props}
  >
    {children}
  </motion.button>
);

// Section wrapper
const Section = ({ id, children, className = '' }) => (
  <section
    id={id}
    className={`relative py-20 md:py-28 ${className}`}
    style={{ backgroundColor: BG_HEX }}
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      {children}
    </div>
  </section>
);

// ---------- MOVING LINES BACKGROUND (replaces matrix) ----------

const MovingLinesBackground = ({ density = 18 }) => {
  const lines = useMemo(
    () =>
      Array.from({ length: density }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        width: Math.random() * 160 + 80,
        delay: Math.random() * 5,
        duration: 8 + Math.random() * 8,
        opacity: 0.15 + Math.random() * 0.4,
        angle: Math.random() * 30 - 15,
      })),
    [density]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {lines.map((line) => (
        <motion.div
          key={line.id}
          className="absolute h-px rounded-full"
          style={{
            top: line.top,
            width: line.width,
            background: `linear-gradient(90deg, transparent, ${PRIMARY_COLOR}, transparent)`,
            opacity: line.opacity,
            transform: `rotate(${line.angle}deg)`,
          }}
          initial={{ x: '-30%' }}
          animate={{ x: '130%' }}
          transition={{
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'linear',
            duration: line.duration,
            delay: line.delay,
          }}
        />
      ))}

      {/* Soft brand blobs */}
      <div
        className="absolute -top-40 -left-20 w-80 h-80 rounded-full blur-3xl"
        style={{ backgroundColor: `${PRIMARY_COLOR}24` }}
      />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#1e293b]/60 blur-3xl" />
    </div>
  );
};

// ---------- HEADER ----------

const Header = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { id: 'features', label: 'Features' },
    { id: 'workflow', label: 'Workflow' },
    { id: 'docs', label: 'Docs' },
    { id: 'pricing', label: 'Pricing' },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b border-white/5 bg-black/40 backdrop-blur-xl"
      style={{ backgroundColor: '#041012ee' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
<a href="https://explified.com/" className="flex items-center gap-2">
  <div
    className="w-8 h-8 rounded-xl flex items-center justify-center shadow-lg"
    style={{
      background: `radial-gradient(circle at 30% 20%, ${PRIMARY_COLOR}, #020617 65%)`,
    }}
  >
    <Server className="w-4 h-4 text-white" />
  </div>

  <div className="flex flex-col leading-tight">
    <span className="font-semibold text-white tracking-tight">
      DevLink API
    </span>



    {/* by Explified */}
    <a
      href="https://explified.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-[11px] font-medium tracking-wide mt-[1px]"
      style={{ color: "#1B8F8F" }}
    >
      by Explified
    </a>
  </div>
</a>


        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-gray-300 hover:text-white transition"
            >
              {item.label}
            </a>
          ))}
     
          {/* removed Start Free button */}
        </nav>

        {/* Mobile */}
        <button
          className="md:hidden text-gray-200"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/5 bg-[#041012] px-4 pb-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="block py-2 text-sm text-gray-200"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2">
            <GhostButton className="flex-1 text-xs">Login</GhostButton>
            {/* removed mobile Start Free */}
          </div>
        </div>
      )}
    </header>
  );
};

// ---------- HERO + SMALL 4-LINE CODE PANEL ----------

const CodePanel = () => {
  const CODE_LINES = useMemo(
    () => [
      {
        raw: '// Edge-native API client (Node / Browser)',
        jsx: (
          <span className="text-[#6A9955]">
            {'// Edge-native API client (Node / Browser)'}
          </span>
        ),
      },
      {
        raw: "import EdgeClient from 'devlink/edge-sdk';",
        jsx: (
          <>
            <span className="text-[#C586C0]">import</span>{' '}
            <span className="text-[#9CDCFE]">EdgeClient</span>{' '}
            <span className="text-[#C586C0]">from</span>{' '}
            <span className="text-[#CE9178]">'devlink/edge-sdk'</span>;
          </>
        ),
      },
      {
        raw: 'const api = new EdgeClient({',
        jsx: (
          <>
            <span className="text-[#C586C0]">const</span>{' '}
            <span className="text-[#9CDCFE]">api</span>{' '}
            <span className="text-[#D4D4D4]">=</span>{' '}
            <span className="text-[#C586C0]">new</span>{' '}
            <span className="text-[#4EC9B0]">EdgeClient</span>
            <span className="text-[#D4D4D4]">({'{'}</span>
          </>
        ),
      },
      {
        raw: "  region: 'auto',",
        jsx: (
          <>
            {'  '}
            <span className="text-[#9CDCFE]">region</span>
            <span className="text-[#D4D4D4]">: </span>
            <span className="text-[#CE9178]">'auto'</span>
            <span className="text-[#D4D4D4]">,</span>
          </>
        ),
      },
    ],
    []
  );

const [completedIndexes, setCompletedIndexes] = useState([]);
const [currentLineIndex, setCurrentLineIndex] = useState(0);
const [currentText, setCurrentText] = useState('');
  useEffect(() => {
    const TYPING_SPEED = 25;
    const LINE_PAUSE = 260;
    const LOOP_PAUSE = 2000;

    if (currentLineIndex >= CODE_LINES.length) {
      const timeout = setTimeout(() => {
        setCompletedIndexes([]);
        setCurrentLineIndex(0);
        setCurrentText('');
      }, LOOP_PAUSE);
      return () => clearTimeout(timeout);
    }

    const full = CODE_LINES[currentLineIndex].raw;

    if (currentText.length < full.length) {
      const timeout = setTimeout(
        () => setCurrentText(full.slice(0, currentText.length + 1)),
        TYPING_SPEED
      );
      return () => clearTimeout(timeout);
    }

    const lineTimeout = setTimeout(() => {
      setCompletedIndexes((prev) => [...prev, currentLineIndex]);
      setCurrentLineIndex((idx) => idx + 1);
      setCurrentText('');
    }, LINE_PAUSE);

    return () => clearTimeout(lineTimeout);
  }, [currentLineIndex, currentText, CODE_LINES]);

  return (
    <div className="[perspective:1200px]">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, type: 'spring' }}
        whileHover={{ rotateX: -6, rotateY: 8, translateY: -8 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative rounded-2xl border border-white/10 bg-[#050b12] shadow-2xl overflow-hidden max-w-sm ml-auto"
      >
        {/* Tiny tab bar with one tab */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#050b12] px-3 py-1.5">
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-1 px-3 py-1 rounded-md bg-[#0b1520] text-[11px] text-gray-100 border border-white/15">
              edge-demo.ts
              <span className="text-[9px] text-[#7dd3c9]">●</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[9px] text-gray-500">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            <span className="uppercase tracking-[0.14em]">edge</span>
          </div>
        </div>

        {/* Header bar */}
        <div className="relative flex items-center justify-between px-3 py-2 border-b border-white/10 bg-[#08101a]">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
          </div>
          <span className="text-[10px] text-gray-400 font-mono px-2 rounded bg-white/5">
            apps/devlink/edge-demo.ts
          </span>
          <Terminal className="w-3.5 h-3.5 text-gray-500" />
        </div>

        {/* Code body */}
        <div className="relative p-3 font-mono text-[11px] leading-relaxed text-[#D4D4D4] bg-[#0b1520]">
          <div className="max-h-[120px] overflow-hidden">
            <div className="flex">
              {/* Line numbers */}
              <div className="pr-3 text-right select-none text-[#858585] text-[10px] pt-[1px]">
                {completedIndexes.map((idx) => (
                  <div key={`ln-${idx}`}>{idx + 1}</div>
                ))}
                {currentLineIndex < CODE_LINES.length && (
                  <div>{currentLineIndex + 1}</div>
                )}
              </div>
              {/* Code */}
              <div className="flex-1">
                {completedIndexes.map((idx) => (
                  <div key={idx} className="whitespace-pre">
                    {CODE_LINES[idx].jsx}
                  </div>
                ))}
                {currentLineIndex < CODE_LINES.length && (
                  <div className="whitespace-pre text-[#D4D4D4]">
                    {currentText}
                    <span className="inline-block w-2 h-4 align-middle bg-[#D4D4D4] animate-pulse ml-0.5" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5 text-[9px] text-gray-400">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                <Zap className="w-3 h-3" />
                p95 &lt; 30ms
              </span>
              <span className="hidden sm:inline">region: auto</span>
            </div>
            <span className="hidden sm:inline text-[9px] text-gray-500">node18 • edge</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Hero = () => {
  return (
    <Section id="top" className="pt-16 md:pt-20">
      <MovingLinesBackground density={20} />

      <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-emerald-300"
            style={{ borderColor: `${PRIMARY_COLOR}60`, backgroundColor: `${PRIMARY_COLOR}24` }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Edge-distributed API platform
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white tracking-tight">
            Ship APIs that feel
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#4fd1c5] via-[#8be9e2] to-[#38b2ac]">
              instant anywhere on Earth.
            </span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-xl">
            DevLink abstracts regions, routing, and failover into a single edge-native API layer.
            Deploy once, and your backend is automatically replicated, cached, and observed across our
            global mesh.
          </p>

          {/* Single Coming Soon CTA */}
          <div className="pt-2 flex">
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex cursor-pointer items-center justify-center px-7 py-2.5 rounded-full text-xs font-semibold text-white shadow-[0_18px_60px_rgba(0,0,0,0.8)]"
              style={{ backgroundColor: '#0e6565' }}
            >
              Coming Soon
            </motion.div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />
              Zero-trust by default
            </div>
            <div className="flex items-center gap-2">
              <Cloud className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />
              Multi-cloud mesh
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />
              Live observability
            </div>
          </div>
        </motion.div>

        {/* Right: small 4-line VS Code-style snippet */}
        <CodePanel />
      </div>
    </Section>
  );
};

// ---------- FEATURES ----------

const FeatureCard = ({ icon: Icon, title, desc, badge }) => (
  <div className="[perspective:1200px]">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      whileHover={{ rotateX: -4, rotateY: 6, translateY: -8 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-[#07131b] to-[#02060b] p-5 shadow-lg overflow-hidden"
    >
      <div
        className="absolute inset-x-0 -top-24 h-40 opacity-35 blur-3xl"
        style={{ background: `linear-gradient(to bottom, ${PRIMARY_COLOR}80, transparent)` }}
      />
      <div className="relative z-10 space-y-3">
        <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-black/60 border border-white/10">
          <Icon className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />
        </div>
        <div className="flex items-center gap-3">
          <h3 className="text-white font-semibold text-lg">{title}</h3>
          {badge && (
            <span className="text-[10px] uppercase tracking-[0.15em] text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
              {badge}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-400">{desc}</p>
      </div>
    </motion.div>
  </div>
);

const Features = () => {
  const features = [
    {
      icon: Cpu,
      title: 'Edge compute runtime',
      desc: 'Run TypeScript, JS, or WASM functions on 250+ edge locations with cold starts under 5ms.',
      badge: 'Ultra-low latency',
    },
    {
      icon: HardDrive,
      title: 'Global data fabric',
      desc: 'Replicated KV, document, and queue primitives with tunable consistency and regional pinning.',
      badge: 'Strong / eventual',
    },
    {
      icon: Clock,
      title: 'Real-time telemetry',
      desc: 'Query traces, logs, and metrics with second-level freshness directly from your CLI or dashboard.',
      badge: 'Live',
    },
  ];

  return (
    <Section id="features" className="mt-16 md:mt-20">
      <MovingLinesBackground density={12} />
      <div className="text-center mb-10">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#7dd3c9] mb-2">
          CORE CAPABILITIES
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
          Everything your backend needs,
          <span className="text-[#7dd3c9]"> already wired in.</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {features.map((f) => (
          <FeatureCard key={f.title} {...f} />
        ))}
      </div>
    </Section>
  );
};

// ---------- WORKFLOW ----------

const Workflow = () => {
  const steps = [
    {
      icon: GitBranch,
      title: 'Connect your repo',
      body: 'Link GitHub, GitLab, or Bitbucket. We infer your stack and generate an infra plan in seconds.',
      tag: '1 command',
    },
    {
      icon: Cloud,
      title: 'Preview every branch',
      body: 'Each PR gets a full-stack, edge-distributed preview URL with isolated data & secrets.',
      tag: 'Per-PR envs',
    },
    {
      icon: Rocket,
      title: 'Promote to global',
      body: 'One merge, atomic rollout, region-by-region health checks, and instant rollbacks.',
      tag: 'Safe deploys',
    },
  ];

  return (
    <Section id="workflow" className="mt-16 md:mt-20">
      <MovingLinesBackground density={10} />
      <div className="grid md:grid-cols-[1.2fr,0.9fr] gap-10 items-center">
        {/* Text side */}
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#7dd3c9] mb-2">
            GIT-NATIVE FLOW
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            From push to <span className="text-[#7dd3c9]">planet-scale deploy</span> in minutes.
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mb-6 max-w-lg">
            DevLink is a deployment engine sitting on top of a global edge mesh. Ship like it&rsquo;s a
            single region, but with all traffic automatically routed, cached, and observed around the
            world.
          </p>

          <ul className="space-y-4">
            {steps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex gap-3"
              >
                <div className="mt-1">
                  <div className="w-8 h-8 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center">
                    <step.icon className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10">
                      {step.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400">{step.body}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Pipeline card */}
        <div className="[perspective:1200px]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, type: 'spring' }}
            whileHover={{ rotateX: -5, rotateY: -8, translateY: -8 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#07131b] to-[#02060b] p-5 shadow-2xl"
          >
            <h3 className="text-xs font-semibold text-gray-300 mb-3 flex items-center gap-2">
              <Cloud className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />
              live deployment graph
            </h3>
            <div className="relative py-6">
              <div
                className="absolute left-7 top-4 bottom-4 w-px"
                style={{
                  background: `linear-gradient(to bottom, ${PRIMARY_COLOR}90, transparent)`,
                }}
              />

              {['commit', 'preview', 'global'].map((label, i) => (
                <div key={label} className="flex items-center gap-3 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full border flex items-center justify-center ${
                        i === 2
                          ? 'border-emerald-400/70 bg-emerald-500/10'
                          : 'border-cyan-400/60 bg-cyan-500/10'
                      }`}
                    >
                      {i === 0 && <GitBranch className="w-4 h-4 text-[#7dd3c9]" />}
                      {i === 1 && <Globe className="w-4 h-4 text-[#7dd3c9]" />}
                      {i === 2 && <Rocket className="w-4 h-4 text-emerald-300" />}
                    </div>
                  </div>
                  <div className="flex-1 text-xs text-gray-300">
                    <div className="flex items-center justify-between">
                      <span className="uppercase tracking-[0.18em] text-[10px] text-gray-400">
                        {label}
                      </span>
                      <span className="text-[10px] text-emerald-300">
                        {i === 0 && 'git push origin main'}
                        {i === 1 && 'PR #42 • preview-devlink.app'}
                        {i === 2 && 'stable • 238 edge regions'}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-slate-900 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: i === 0 ? '40%' : i === 1 ? '80%' : '100%',
                          background: `linear-gradient(to right, ${PRIMARY_COLOR}, #7c3aed)`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] text-gray-400">
              <span>CI: passed • tests: 182 • coverage: 97%</span>
              <span className="text-emerald-300">Safe to deploy</span>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

// ---------- DOCS ----------

const Docs = () => {
  const items = [
    {
      title: 'Quickstart templates',
      text: 'Drop-in examples for REST, GraphQL, queues, webhooks, and CRON workloads.',
    },
    {
      title: 'Language SDKs',
      text: 'First-class clients for TypeScript, Go, Python, and Rust with type-safe bindings.',
    },
    {
      title: 'Runtime recipes',
      text: 'Patterns for auth, rate limiting, multitenancy, and blue-green rollouts.',
    },
  ];

  return (
    <Section id="docs" className="mt-16 md:mt-20">
      <MovingLinesBackground density={9} />
      <div className="text-center mb-8">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#7dd3c9] mb-2">
          DOCUMENTATION
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Docs written like a senior engineer pair-programming you.
        </h2>
        <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
          Every API method, example, and guide is generated from the live schema and versioned with your
          deployments, so you never read stale docs again.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-5 mb-8">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-[#07131b] p-4 text-left shadow-md"
          >
            <h3 className="text-sm font-semibold text-white mb-1.5 flex items-center gap-2">
              <FileText className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />
              {item.title}
            </h3>
            <p className="text-xs text-gray-400">{item.text}</p>
          </div>
        ))}
      </div>

      <div
        className="flex flex-col sm:flex-row items-center justify-between gap-4 border border-dashed rounded-2xl px-4 py-4"
        style={{ borderColor: '#7dd3c9', backgroundColor: `${PRIMARY_COLOR}12` }}
      >
        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#e0fdf8]">
          <div className="w-8 h-8 rounded-xl border border-[#7dd3c9] bg-black/40 flex items-center justify-center">
            <Terminal className="w-4 h-4" style={{ color: PRIMARY_COLOR }} />
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7dd3c9]">
              install sdk
            </div>
            <div className="font-mono text-[11px] bg-black/60 px-2 py-1 rounded mt-1 text-gray-100">
              npm install devlink-sdk
            </div>
          </div>
        </div>
        <a href="https://app.explified.com/login"><PrimaryButton className="w-full sm:w-auto text-xs sm:text-sm">
          Open API reference
        </PrimaryButton></a>
      </div>
    </Section>
  );
};

// ---------- PRICING (coming soon) ----------

const Pricing = () => {
  return (
    <Section id="pricing" className="mt-16 md:mt-20">
      <MovingLinesBackground density={8} />
      <div className="text-center mb-8">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#7dd3c9] mb-2">
          PRICING
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Simple plans, coming soon.
        </h2>
        <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
          We&apos;re finalising pricing that scales from solo devs to global platforms. No surprise
          fees, no opaque add-ons.
        </p>
      </div>

      <div className="max-w-xl mx-auto grid gap-4 md:grid-cols-[1.3fr,0.9fr] items-stretch">
        {/* Developer tier */}
        <div className="[perspective:1200px]">
          <motion.div
            whileHover={{ rotateX: -5, rotateY: 6, translateY: -6 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="rounded-2xl border border-white/10 bg-[#07131b] p-5 shadow-xl"
          >
            <div className="flex items-baseline justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Developer tier</h3>
              <span className="text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/40 rounded-full px-2 py-0.5">
                Best for starting
              </span>
            </div>

            {/* Coming soon pill instead of price */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/15 px-3 py-1 text-[11px] text-[#e0fdf8]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Pricing coming soon
              </span>
            </div>

            <ul className="space-y-2 text-xs text-gray-300 mb-4">
              <li>• Edge environments for preview & production</li>
              <li>• Generous free invocation and bandwidth pool</li>
              <li>• Basic observability & live logs</li>
              <li>• Email & community support</li>
            </ul>
            <PrimaryButton className="w-full text-sm">
              Join waitlist
            </PrimaryButton>
          </motion.div>
        </div>

        {/* Scale tier */}
        <div className="[perspective:1200px]">
          <motion.div
            whileHover={{ rotateX: -5, rotateY: -6, translateY: -6 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="rounded-2xl border border-[#7dd3c9] bg-[#042320] p-4 text-xs text-[#e0fdf8] shadow-lg"
          >
            <h3 className="text-sm font-semibold mb-2">Scale & Enterprise</h3>
            <p className="mb-2">
              For teams running serious workloads, with higher retention windows, reserved capacity and
              custom SLAs.
            </p>
            <ul className="space-y-1 mb-3">
              <li>• SLO-backed latency guarantees</li>
              <li>• 30–90d observability retention</li>
              <li>• VPC peering & private networking</li>
              <li>• Dedicated solutions engineer</li>
            </ul>
            <GhostButton className="w-full text-xs">
              Enterprise pricing coming soon
            </GhostButton>
          </motion.div>
        </div>
      </div>

      {/* All plans include */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-[11px] text-gray-300">
        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
          No lock-in • export any time
        </span>
        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
          Transparent usage-based billing
        </span>
        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
          Global edge network included
        </span>
      </div>
    </Section>
  );
};

const CTA = () => (
  <Section id="cta" className="mt-16 md:mt-20">
    <MovingLinesBackground density={7} />
    <div
      className="rounded-3xl border px-6 py-8 sm:px-10 sm:py-10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_0_40px_rgba(27,143,143,0.5)]"
      style={{
        borderColor: `${PRIMARY_COLOR}80`,
        background: `linear-gradient(135deg, ${PRIMARY_COLOR}26, #020617 60%)`,
      }}
    >
      <div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-2">
          DevLink is in private beta.
        </h2>
        <p className="text-sm sm:text-base text-[#c4f5ea] max-w-xl">
          We&apos;re working with a small group of teams to harden the platform. Join the waitlist and be
          the first to know when public access opens up.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <PrimaryButton className="flex-1 sm:flex-none">
          Join beta waitlist
          <ArrowRight className="inline-block ml-1 w-4 h-4" />
        </PrimaryButton>
      </div>
    </div>
  </Section>
);

// ---------- EXPLIFIED-STYLE FOOTER ----------

const Footer = () => (
     <footer className="bg-black pt-16 pb-8 border-t border-white/10 text-sm w-full">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          {/* Top link columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-gray-400">
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://labs.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Labs
                  </a>
                </li>
                <li>
                  <a
                    href="https://stream.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Stream
                  </a>
                </li>
                <li>
                  <a
                    href="https://developer.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Developer
                  </a>
                </li>
                <li>
                  <a
                    href="https://affiliate.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Affiliate
                  </a>
                </li>
                <li>
                  <a
                    href="https://beacon.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Beacon
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Products</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://notes.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Notes
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/quickshot/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    QuickShot
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/youtube-summarizer/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Youtube Summariser
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/yt-insight-saas/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    YT Insight
                  </a>
                </li>
                <li>
                  <a
                    href="https://expli.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Expli
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://explified.com/blog/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/our-projects/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Our Projects
                  </a>
                </li>
                <li>
                  <a
                    href="https://community.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Community
                  </a>
                </li>
                <li>
                  <a
                    href="https://academy.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Academy
                  </a>
                </li>
                <li>
                  <a
                    href="https://events.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Events
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://explified.com/about-us/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    About us
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/partners/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Partners
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/terms-of-service/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/privacy-policy/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/refund-terms/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Refund Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom row */}
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#23b5b5] rounded flex items-center justify-center">
                <Sparkles className="text-black w-3 h-3 fill-current" />
              </div>
              <span className="font-semibold text-white text-base">
                Explified
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-gray-400">
              <a
                href="#"
                className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span className="text-xs md:text-sm">Instagram</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span className="text-xs md:text-sm">LinkedIn</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
              >
                <Youtube className="w-4 h-4" />
                <span className="text-xs md:text-sm">YouTube</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
              >
                <Twitter className="w-4 h-4" />
                <span className="text-xs md:text-sm">Twitter / X</span>
              </a>
            </div>

          </div>
        </div>
      </footer>
);

// ---------- MAIN APP ----------

const Developer = () => {
  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: BG_HEX }}>
      <Header />
      <main>
        <Hero />
        <Features />
        <Workflow />
        <Docs />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Developer;


