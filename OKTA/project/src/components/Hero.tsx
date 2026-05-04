import { Link } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, Zap, Globe } from 'lucide-react';
import { useScrollReveal, useAnimatedCounter } from '../hooks/useAnimations';

function StatCounter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useAnimatedCounter(end, 2000);
  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl font-extrabold text-white">
        {count}
        <span className="text-cyan-400">{suffix}</span>
      </div>
      <div className="text-gray-400 text-sm mt-1">{label}</div>
    </div>
  );
}

const floatingCards = [
  { icon: Zap, label: 'Fast Delivery', color: 'from-amber-400 to-orange-500' },
  { icon: Globe, label: 'Global Reach', color: 'from-emerald-400 to-teal-500' },
  { icon: Sparkles, label: 'Innovation', color: 'from-cyan-400 to-blue-500' },
];

export default function Hero() {
  const { ref: revealRef, visible } = useScrollReveal(0.1);

  return (
    <section className="relative hero-gradient min-h-screen flex items-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] bg-teal-500/6 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/6 w-[300px] h-[300px] bg-sky-500/5 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '4s' }} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />

        {/* Floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 4}s ease-in-out ${Math.random() * 3}s infinite`,
            }}
          />
        ))}
      </div>

      <div ref={revealRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0 lg:min-h-screen lg:flex lg:items-center w-full">
        <div className="lg:w-1/2 lg:pr-12">
          <div
            className={`transition-all duration-1000 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="section-label mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Trusted Technology Partner
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
              Your Vision is{' '}
              <span className="relative">
                <span className="gradient-text">Our Mission</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8c40-6 80-6 120-2s56 4 76-2" stroke="url(#underline-grad)" strokeWidth="3" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="underline-grad" x1="0" y1="0" x2="200" y2="0">
                      <stop stopColor="#22d3ee"/>
                      <stop offset="1" stopColor="#0891b2"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300/90 leading-relaxed mb-10 max-w-xl">
              We are reliable. We are strong in support services. We lead the growing technology
              with innovative solutions that drive your business forward.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <Link to="/services" className="btn-primary gap-2 text-base px-8 py-4">
                Explore Services <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn-outline gap-2 text-base px-8 py-4">
                <Play size={18} /> Learn More
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-sm">
              <StatCounter end={500} suffix="+" label="Clients Served" />
              <StatCounter end={15} suffix="+" label="Years Experience" />
              <StatCounter end={98} suffix="%" label="Satisfaction Rate" />
            </div>
          </div>
        </div>

        {/* Right side - floating cards */}
        <div className="hidden lg:block lg:w-1/2 relative h-[500px]">
          {floatingCards.map((card, i) => {
            const positions = [
              { top: '10%', right: '5%' },
              { top: '45%', right: '25%' },
              { bottom: '10%', right: '0%' },
            ];
            const pos = positions[i];
            return (
              <div
                key={card.label}
                className={`absolute glass rounded-2xl p-6 w-56 ${i === 1 ? 'animate-float' : 'animate-float-delayed'}`}
                style={{ ...pos, animationDelay: `${i * 0.5}s` }}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <card.icon size={22} className="text-white" />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">{card.label}</h3>
                <p className="text-gray-400 text-sm">Delivering excellence at every step</p>
                <div className="mt-3 flex items-center gap-1">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
                  ))}
                </div>
              </div>
            );
          })}

          {/* Decorative ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-cyan-500/10 animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-cyan-500/5" />
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-gray-400 text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-6 h-9 rounded-full border-2 border-gray-400/30 flex justify-center pt-2">
          <div className="w-1 h-2.5 rounded-full bg-cyan-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
