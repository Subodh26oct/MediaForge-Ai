import Link from "next/link";
import {
  SignInButton,
  SignUpButton,
  Show,
} from "@clerk/nextjs";
import {
  VideoIcon,
  ScissorsIcon,
  Share2Icon,
  ZapIcon,
  ShieldCheckIcon,
  UsersIcon,
  ArrowRightIcon,
  CloudIcon,
  LayersIcon,
  Wand2Icon,
  SparklesIcon,
} from "lucide-react";

export default function LandingPage() {
  const features = [
    {
      icon: VideoIcon,
      title: "AI Video Compression",
      description:
        "Upload videos and let Cloudinary AI automatically compress and optimize them — cutting file size by up to 70% with zero quality loss.",
      color: "text-violet-400",
      bg: "bg-violet-500/10 border-violet-500/20",
    },
    {
      icon: ScissorsIcon,
      title: "Background Eraser",
      description:
        "Remove image backgrounds instantly with Cloudinary's AI-powered background removal. Export as transparent PNG in seconds.",
      color: "text-cyan-400",
      bg: "bg-cyan-500/10 border-cyan-500/20",
    },
    {
      icon: Share2Icon,
      title: "Social Media Formatter",
      description:
        "Auto-resize and reformat images for any platform — Instagram, Twitter, LinkedIn, YouTube — with smart Cloudinary transformations.",
      color: "text-pink-400",
      bg: "bg-pink-500/10 border-pink-500/20",
    },
    {
      icon: Wand2Icon,
      title: "AI Image Enhancer",
      description:
        "Upscale and restore image quality instantly using Cloudinary's Generative AI. Breathe new life into low-res photos.",
      color: "text-yellow-400",
      bg: "bg-yellow-500/10 border-yellow-500/20",
    },
    {
      icon: ShieldCheckIcon,
      title: "Secure & Auth-Protected",
      description:
        "Every upload and transformation is gated behind Clerk authentication. Your media is private, secure, and only accessible to you.",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20",
    },
    {
      icon: UsersIcon,
      title: "Built for Collaboration",
      description:
        "Share processed assets, track upload history, and collaborate with your team. A shared media workspace for modern teams.",
      color: "text-orange-400",
      bg: "bg-orange-500/10 border-orange-500/20",
    },
  ];

  const stats = [
    { value: "70%", label: "Avg. file size reduction" },
    { value: "<1s", label: "Processing speed" },
    { value: "∞", label: "Formats supported" },
    { value: "100%", label: "AI-powered" },
  ];

  const poweredBy = [
    { icon: CloudIcon, name: "Cloudinary AI", desc: "Media transformation engine" },
    { icon: LayersIcon, name: "Next.js 15", desc: "Full-stack React framework" },
    { icon: ShieldCheckIcon, name: "Clerk Auth", desc: "Enterprise-grade authentication" },
    { icon: ZapIcon, name: "Neon Postgres", desc: "Serverless database layer" },
  ];

  return (
    <div className="min-h-screen bg-[#050510] text-white overflow-x-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      {/* Glow orbs */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/8 rounded-full blur-[100px] pointer-events-none" />

      {/* ── NAVBAR ── */}
      <nav className="relative z-50 flex items-center justify-between px-6 md:px-16 py-5 border-b border-white/5 backdrop-blur-md bg-[#050510]/80">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
            <SparklesIcon className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            MediaForge
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#powered-by" className="hover:text-white transition-colors">Powered By</a>
          <a href="#stats" className="hover:text-white transition-colors">Performance</a>
        </div>
        <div className="flex items-center gap-3">
          <Show when="signed-out">
            <>
              <SignInButton mode="modal">
                <span className="inline-block text-sm text-white/70 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer">
                  Sign In
                </span>
              </SignInButton>
              <SignUpButton mode="modal">
                <span className="inline-block text-sm bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-500 hover:to-violet-400 text-white px-5 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg shadow-violet-500/25 cursor-pointer">
                  Get Started →
                </span>
              </SignUpButton>
            </>
          </Show>
          <Show when="signed-in">
            <Link
              href="/home"
              className="text-sm bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-500 hover:to-violet-400 text-white px-5 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg shadow-violet-500/25 flex items-center gap-2"
            >
              Open App <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </Show>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative z-10 text-center px-6 pt-28 pb-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold px-4 py-2 rounded-full mb-8">
          <SparklesIcon className="w-3.5 h-3.5" />
          Powered by Cloudinary AI · Next.js 15 · Clerk
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
          The AI-Native{" "}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            Media Platform
          </span>{" "}
          for Modern Teams
        </h1>

        <p className="mt-6 text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
          Upload, transform, compress, and share media at the speed of AI.
          MediaForge connects Cloudinary's intelligent transformation engine
          directly to your workflow.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Show when="signed-out">
            <>
              <SignUpButton mode="modal">
                <span className="group inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-300 shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 cursor-pointer">
                  Start for Free <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </SignUpButton>
              <SignInButton mode="modal">
                <span className="inline-flex items-center gap-2 border border-white/10 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/5 px-8 py-4 rounded-xl font-semibold text-base transition-all duration-300 cursor-pointer">
                  Sign In
                </span>
              </SignInButton>
            </>
          </Show>
          <Show when="signed-in">
            <Link
              href="/home"
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-300 shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105"
            >
              Go to Dashboard
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Show>
        </div>

        {/* Hero preview card */}
        <div className="mt-20 max-w-4xl mx-auto rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden shadow-2xl shadow-violet-500/10">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/3">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <span className="ml-3 text-xs text-white/30 font-mono">mediaforge.app/dashboard</span>
          </div>
          <div className="grid grid-cols-4 gap-4 p-6">
            {["Video Compression", "Background Removal", "Social Formatter", "AI Enhancer"].map((t, i) => (
              <div
                key={t}
                className="rounded-xl border border-white/8 bg-white/5 p-4 text-left hover:border-violet-500/40 transition-all duration-300 group cursor-default"
              >
                <div className={`w-8 h-8 rounded-lg mb-3 flex items-center justify-center ${
                  i === 0 ? "bg-violet-500/20" : i === 1 ? "bg-cyan-500/20" : i === 2 ? "bg-pink-500/20" : "bg-yellow-500/20"
                }`}>
                  {i === 0 ? <VideoIcon className="w-4 h-4 text-violet-400" /> :
                   i === 1 ? <ScissorsIcon className="w-4 h-4 text-cyan-400" /> :
                   i === 2 ? <Share2Icon className="w-4 h-4 text-pink-400" /> :
                   <Wand2Icon className="w-4 h-4 text-yellow-400" />}
                </div>
                <p className="text-xs font-semibold text-white/80">{t}</p>
                <p className="text-xs text-white/30 mt-1">Cloudinary AI</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section id="stats" className="relative z-10 py-16 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-extrabold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                {s.value}
              </div>
              <div className="text-sm text-white/40 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="relative z-10 py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">
              What MediaForge Does
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Every tool your media workflow needs
            </h2>
            <p className="mt-4 text-white/40 max-w-xl mx-auto">
              From video compression to AI background removal, all powered by
              Cloudinary's intelligent transformation engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className={`group rounded-2xl border p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${f.bg}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${f.bg}`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── POWERED BY ── */}
      <section id="powered-by" className="relative z-10 py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">
            Built On
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12">
            Production-grade tech stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {poweredBy.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-white/8 bg-white/3 p-6 text-center hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-300"
              >
                <p.icon className="w-7 h-7 mx-auto mb-3 text-violet-400" />
                <p className="font-semibold text-sm">{p.name}</p>
                <p className="text-xs text-white/30 mt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COLLABORATION CTA ── */}
      <section className="relative z-10 py-28 px-6">
        <div className="max-w-4xl mx-auto rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-900/30 via-fuchsia-900/20 to-cyan-900/20 p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
          <UsersIcon className="w-12 h-12 mx-auto mb-4 text-violet-400 relative z-10" />
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 relative z-10">
            Built for teams that move fast
          </h2>
          <p className="text-white/50 max-w-xl mx-auto mb-8 leading-relaxed relative z-10">
            MediaForge is designed from the ground up for real collaboration.
            Share processed assets, maintain a unified media history, and give
            every team member the AI tools they need — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link
              href="/collaborate"
              className="group inline-flex items-center gap-2 bg-white text-violet-900 font-bold px-8 py-4 rounded-xl hover:bg-violet-50 transition-all duration-200 hover:scale-105 shadow-2xl"
            >
              Start Collaborating
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 border-t border-white/5 py-10 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
            <SparklesIcon className="w-3 h-3 text-white" />
          </div>
          <span className="font-bold text-sm bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            MediaForge
          </span>
        </div>
        <p className="text-xs text-white/25">
          © {new Date().getFullYear()} MediaForge. AI-powered media platform. Built with Next.js, Cloudinary & Clerk.
        </p>
      </footer>
    </div>
  );
}
