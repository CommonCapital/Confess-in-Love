import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <div className="max-w-3xl space-y-12">
        <div className="space-y-6">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-tight">
            Tell them how you <span className="text-primary italic">feel</span>.
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-white/60 font-medium tracking-wide max-w-2xl mx-auto">
            Create a beautiful, private whisper link. One person. One message. One moment.
          </p>

        </div>


        <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
          <Link
            href="/create"
            className="px-12 py-5 bg-primary text-white text-xl font-black rounded-pill hover:scale-105 transition-all shadow-pulse hover:shadow-pulseMedium active:scale-95 tracking-wide"
          >
            Start Writing
          </Link>
          <Link
            href="https://github.com/CommonCapital/Confess-in-Love"
            target="_blank"
            className="px-12 py-5 bg-white/5 backdrop-blur-md text-white text-xl font-black rounded-pill border border-white/10 hover:bg-white/10 transition-all active:scale-95 tracking-wide"
          >
            GitHub
          </Link>
        </div>

        <div className="pt-4">
          <Link
            href="/dashboard"
            className="text-white/40 hover:text-white/60 font-black text-sm uppercase tracking-widest transition-colors"
          >
            My Dashboard
          </Link>
        </div>


        <div className="pt-24 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left">
          <div className="p-8 bg-white/5 backdrop-blur-sm rounded-organic border border-white/10 space-y-4 hover:bg-white/10 transition-colors">
            <div className="text-3xl text-primary">✨</div>
            <h3 className="text-xl font-black text-white tracking-wide">Beautiful Themes</h3>
            <p className="text-sm text-white/50 leading-relaxed">Dress your words in animated backgrounds that match your mood.</p>
          </div>
          <div className="p-8 bg-white/5 backdrop-blur-sm rounded-organic border border-white/10 space-y-4 hover:bg-white/10 transition-colors">
            <div className="text-3xl text-primary">🔒</div>
            <h3 className="text-xl font-black text-white tracking-wide">Private & Simple</h3>
            <p className="text-sm text-white/50 leading-relaxed">No accounts to read. No followers. Just a link for that one person.</p>
          </div>
          <div className="p-8 bg-white/5 backdrop-blur-sm rounded-organic border border-white/10 space-y-4 hover:bg-white/10 transition-colors">
            <div className="text-3xl text-primary">⚡</div>
            <h3 className="text-xl font-black text-white tracking-wide">Instant Sharing</h3>
            <p className="text-sm text-white/50 leading-relaxed">Write it at 11pm when the feeling hits. Share it instantly.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

