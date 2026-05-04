import { Link } from 'react-router-dom';
import { Briefcase, Users, Plane, TrendingUp, Award, Zap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const highlights = [
  {
    icon: Briefcase,
    title: 'Job Openings',
    description: 'Explore exciting career opportunities across technology, consulting, and management roles.',
    gradient: 'from-cyan-500 to-blue-600',
    stat: '50+',
    statLabel: 'Open Roles',
  },
  {
    icon: Users,
    title: 'Referral Program',
    description: 'Refer talented professionals and earn rewards while helping us build a stronger team.',
    gradient: 'from-teal-500 to-emerald-600',
    stat: '$2K+',
    statLabel: 'Referral Bonus',
  },
  {
    icon: Plane,
    title: 'Immigration Support',
    description: 'We support H1B, Perm, I-140, I-485, CPT, OPT, and STEM OPT visa processes for qualified candidates.',
    gradient: 'from-sky-500 to-cyan-600',
    stat: '100%',
    statLabel: 'Visa Support',
  },
];

const perks = [
  { icon: TrendingUp, label: 'Career Growth' },
  { icon: Award, label: 'Recognition' },
  { icon: Zap, label: 'Innovation' },
];

export default function Careers() {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal(0.1);
  const { ref: cardsRef, visible: cardsVisible } = useScrollReveal(0.05);
  const { ref: ctaRef, visible: ctaVisible } = useScrollReveal(0.2);

  return (
    <section id="careers" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-100/30 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-teal-100/30 rounded-full blur-[80px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? 'visible' : ''}`}>
          <div className="section-label mx-auto mb-4">Careers</div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Join Our <span className="gradient-text">Team</span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
            Build your career with a company that values innovation, growth, and people.
          </p>
        </div>

        <div ref={cardsRef} className={`grid md:grid-cols-3 gap-8 mb-16 stagger-children ${cardsVisible ? 'visible' : ''}`}>
          {highlights.map((item) => (
            <div
              key={item.title}
              className="card-hover group bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100/80"
            >
              {/* Top gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${item.gradient}`} />

              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon size={26} className="text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-slate-900">{item.stat}</div>
                    <div className="text-gray-400 text-xs">{item.statLabel}</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Perks bar */}
        <div ref={ctaRef} className={`reveal-scale ${ctaVisible ? 'visible' : ''}`}>
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 hero-gradient" />
            <div className="absolute inset-0 animate-shimmer" />

            <div className="relative px-8 py-10 sm:px-12 sm:py-14 flex flex-col sm:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">Ready to grow with us?</h3>
                <p className="text-gray-300 max-w-md">Join a team that's shaping the future of technology.</p>
              </div>

              <div className="flex items-center gap-6">
                {perks.map((perk) => (
                  <div key={perk.label} className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-xl glass flex items-center justify-center">
                      <perk.icon size={20} className="text-cyan-400" />
                    </div>
                    <span className="text-gray-300 text-xs font-medium">{perk.label}</span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="btn-primary shrink-0 text-base px-8 py-4">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
