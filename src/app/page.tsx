import { ArrowUpRight, ShieldCheck, Zap, BarChart3, Layout, MousePointerClick, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0B] text-white selection:bg-[#9D84FF]/30 font-sans">
      
      {/* Background Glow Effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#9D84FF]/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation (Minimal & Direct) */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-[#9D84FF] rounded-xl flex items-center justify-center shadow-lg shadow-[#9D84FF]/20">
            <Layout size={20} className="text-black stroke-[2.5px]" />
          </div>
          <span className="font-bold text-xl tracking-tight uppercase">Stakent<span className="text-[#9D84FF]">.</span>Design</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Portfolio</a>
          <a href="#" className="hover:text-white transition-colors">The Process</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
        </div>

        <button className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#9D84FF] hover:text-white transition-all duration-300">
          Start Project
        </button>
      </nav>

      {/* Hero Content */}
      <section className="relative z-10 pt-16 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold tracking-[0.15em] text-[#9D84FF] uppercase mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9D84FF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9D84FF]"></span>
            </span>
            Conversion Engineering
          </div>
          
          <h1 className="text-6xl md:text-[84px] font-bold tracking-tighter mb-8 leading-[0.95] max-w-4xl mx-auto">
            We turn viewers <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9D84FF] via-[#B7A4FF] to-[#FFFFFF]">into high-paying clients.</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            Stop losing leads to static templates. We build high-performance 
            digital experiences that bridge the gap between a click and a customer.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button className="w-full sm:w-auto px-10 py-5 bg-[#9D84FF] text-white font-bold rounded-2xl hover:scale-105 shadow-xl shadow-[#9D84FF]/25 transition-all duration-300 flex items-center justify-center gap-2">
              Launch Your Site <ArrowUpRight size={20} />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-[#141416] border border-white/10 text-white font-bold rounded-2xl hover:bg-white/5 transition-all duration-300">
              View Case Studies
            </button>
          </div>
        </div>

        {/* The Live Dashboard Demo (Directly inspired by Stakent) */}
        <div className="mt-24 max-w-6xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-b from-[#9D84FF]/20 to-transparent rounded-[2.5rem] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-700" />
          
          <div className="relative bg-[#0F0F11] border border-white/10 rounded-[2rem] p-5 shadow-2xl overflow-hidden">
            {/* Mock Sidebar Simulation */}
            <div className="flex gap-6">
              <div className="hidden lg:flex flex-col gap-6 w-12 border-r border-white/5 pr-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500"><Layout size={20}/></div>
                <div className="w-10 h-10 rounded-xl bg-[#9D84FF]/10 flex items-center justify-center text-[#9D84FF]"><TrendingUp size={20}/></div>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500"><MousePointerClick size={20}/></div>
              </div>

              <div className="flex-1">
                {/* Header of Mockup */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                  <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">LIVE_CONVERSION_METRICS.LOG</div>
                  <div className="flex gap-2">
                    <div className="px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-bold rounded-full">ACTIVE_SYNC</div>
                  </div>
                </div>

                {/* Stat Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[
                    { label: 'View-to-Lead Rate', val: '14.82%', change: '+6.25%', icon: BarChart3, color: 'text-green-400' },
                    { label: 'Avg. Retention', val: '98.2%', change: '+2.1%', icon: ShieldCheck, color: 'text-[#9D84FF]' },
                    { label: 'Load Speed', val: '0.42s', change: 'Top 1%', icon: Zap, color: 'text-yellow-400' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-[#141416] border border-white/5 p-6 rounded-3xl hover:border-white/20 transition-colors">
                      <div className="flex justify-between items-start mb-6">
                        <div className="p-3 bg-white/5 rounded-2xl"><stat.icon size={22} className="text-gray-400" /></div>
                        <span className={`text-xs font-bold ${stat.color}`}>{stat.change}</span>
                      </div>
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{stat.label}</div>
                      <div className="text-4xl font-bold tracking-tighter">{stat.val}</div>
                    </div>
                  ))}
                </div>

                {/* Chart Area Simulation */}
                <div className="mt-6 h-48 w-full bg-[#141416] border border-white/5 rounded-3xl relative overflow-hidden flex items-center justify-center">
                   <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#9D84FF_1px,transparent_1px)] [background-size:20px_20px]" />
                   <p className="text-gray-600 font-mono text-sm tracking-widest z-10">ANALYZING USER BEHAVIOR...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}