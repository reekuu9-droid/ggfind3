export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/30 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-purple-600/20 blur-[140px] rounded-full" />
      </div>

      {/* NAVBAR */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-xl">
        <div className="text-2xl font-bold text-blue-500 tracking-wide">
          GGFind
        </div>

        <nav className="hidden md:flex gap-8 text-sm text-white/60">
          <a className="hover:text-white transition" href="#">Find Players</a>
          <a className="hover:text-white transition" href="#">Teams</a>
          <a className="hover:text-white transition" href="#">Stats</a>
          <a className="hover:text-white transition" href="#">Membership</a>
        </nav>

        <button className="px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-500 transition shadow-lg shadow-blue-600/30">
          Sign in
        </button>
      </header>

      {/* HERO */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-28">

        {/* badge */}
        <div className="px-4 py-1 rounded-full border border-white/10 bg-white/5 text-white/60 text-sm mb-6 backdrop-blur-md">
          🎮 Competitive matchmaking platform
        </div>

        {/* title */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
          Find teammates who actually{" "}
          <span className="text-blue-500">win games</span>
        </h1>

        {/* subtitle */}
        <p className="mt-6 text-white/60 max-w-2xl text-lg">
          GGFind analyzes FACEIT players, tracks stats, and helps you build stronger teams in seconds.
        </p>

        {/* buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <button className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 transition shadow-lg shadow-blue-600/30">
            Find Players
          </button>

          <button className="px-8 py-3 rounded-full border border-white/15 hover:bg-white/10 transition">
            How it works
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 w-full max-w-4xl">

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="text-2xl font-bold text-blue-500">10K+</div>
            <div className="text-white/60 text-sm mt-1">Players tracked</div>
          </div>

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="text-2xl font-bold text-purple-400">FACEIT</div>
            <div className="text-white/60 text-sm mt-1">Stats integration</div>
          </div>

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="text-2xl font-bold text-green-400">24/7</div>
            <div className="text-white/60 text-sm mt-1">Matchmaking</div>
          </div>

        </div>

      </main>
    </div>
  );
}