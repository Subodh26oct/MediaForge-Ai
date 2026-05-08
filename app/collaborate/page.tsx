import Link from "next/link";
import {
  MailIcon,
  ArrowLeftIcon,
  SparklesIcon,
  UsersIcon,
  MessageSquareIcon,
  ExternalLinkIcon,
} from "lucide-react";

// Lucide removed brand icons, using standard inline SVGs
const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function CollaboratePage() {
  return (
    <div className="min-h-screen bg-[#050510] text-white overflow-x-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-600/8 rounded-full blur-[100px] pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 md:px-16 py-5 border-b border-white/5 backdrop-blur-md bg-[#050510]/80">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
            <SparklesIcon className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            MediaForge
          </span>
        </div>
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Home
        </Link>
      </nav>

      {/* Page content */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <UsersIcon className="w-3.5 h-3.5" />
            Open to Collaboration
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              together
            </span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto leading-relaxed">
            I&apos;m Subodh Kumar — full-stack developer and builder of
            MediaForge. Reach out via any of the channels below. I&apos;m always
            open to collaborating on exciting AI and SaaS projects.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* GitHub */}
          <a
            href="https://github.com/Subodh26oct"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-2xl border border-white/10 bg-white/3 hover:border-violet-500/40 hover:bg-violet-500/5 p-8 text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-violet-500/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 group-hover:border-violet-500/30 transition-colors">
              <GithubIcon className="w-7 h-7 text-white/80" />
            </div>
            <h3 className="font-bold text-lg mb-1">GitHub</h3>
            <p className="text-sm text-white/40 mb-4">@Subodh26oct</p>
            <span className="inline-flex items-center gap-1 text-xs text-violet-400 font-semibold">
              View Profile <ExternalLinkIcon className="w-3 h-3" />
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/subodhln"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-2xl border border-white/10 bg-white/3 hover:border-cyan-500/40 hover:bg-cyan-500/5 p-8 text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-cyan-500/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 group-hover:border-cyan-500/30 transition-colors">
              <LinkedinIcon className="w-7 h-7 text-[#0A66C2]" />
            </div>
            <h3 className="font-bold text-lg mb-1">LinkedIn</h3>
            <p className="text-sm text-white/40 mb-4">subodhln</p>
            <span className="inline-flex items-center gap-1 text-xs text-cyan-400 font-semibold">
              Connect <ExternalLinkIcon className="w-3 h-3" />
            </span>
          </a>

          {/* Email */}
          <a
            href="mailto:subodh261003kumar@gmail.com"
            className="group relative rounded-2xl border border-white/10 bg-white/3 hover:border-pink-500/40 hover:bg-pink-500/5 p-8 text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-pink-500/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 group-hover:border-pink-500/30 transition-colors">
              <MailIcon className="w-7 h-7 text-pink-400" />
            </div>
            <h3 className="font-bold text-lg mb-1">Email</h3>
            <p className="text-sm text-white/40 mb-4 break-all">
              subodh261003kumar@gmail.com
            </p>
            <span className="inline-flex items-center gap-1 text-xs text-pink-400 font-semibold">
              Send Mail <ExternalLinkIcon className="w-3 h-3" />
            </span>
          </a>
        </div>

        {/* What I can collaborate on */}
        <div className="rounded-3xl border border-white/8 bg-white/3 p-10">
          <div className="flex items-center gap-3 mb-6">
            <MessageSquareIcon className="w-6 h-6 text-violet-400" />
            <h2 className="text-2xl font-bold">What I can help with</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "AI-powered SaaS product development",
              "Cloudinary media transformation pipelines",
              "Next.js full-stack architecture",
              "Database design with Prisma + Neon",
              "Clerk authentication integration",
              "Production deployment & DevOps",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm text-white/60"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Back CTA */}
        <div className="text-center mt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            Back to MediaForge
          </Link>
        </div>
      </main>
    </div>
  );
}
