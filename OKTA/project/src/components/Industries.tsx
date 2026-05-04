import { HeartPulse, Landmark, ShoppingBag, Phone, Factory, ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const industries = [
  {
    icon: HeartPulse,
    title: 'Healthcare',
    description: 'HIPAA-compliant solutions for hospitals, clinics, and health-tech companies.',
    gradient: 'from-rose-500 to-pink-600',
    bgGradient: 'from-rose-50 to-pink-50',
  },
  {
    icon: Landmark,
    title: 'Financial Services',
    description: 'Secure, scalable platforms for banking, insurance, and fintech innovation.',
    gradient: 'from-emerald-500 to-teal-600',
    bgGradient: 'from-emerald-50 to-teal-50',
  },
  {
    icon: ShoppingBag,
    title: 'Retail',
    description: 'Omnichannel commerce solutions and supply chain optimization.',
    gradient: 'from-amber-500 to-orange-600',
    bgGradient: 'from-amber-50 to-orange-50',
  },
  {
    icon: Phone,
    title: 'Telecommunications',
    description: 'Network management, billing systems, and customer experience platforms.',
    gradient: 'from-sky-500 to-blue-600',
    bgGradient: 'from-sky-50 to-blue-50',
  },
  {
    icon: Factory,
    title: 'Manufacturing',
    description: 'IoT, ERP integration, and smart factory solutions for Industry 4.0.',
    gradient: 'from-cyan-500 to-teal-600',
    bgGradient: 'from-cyan-50 to-teal-50',
  },
];

export default function Industries() {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal(0.1);
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.05);

  return (
    <section id="industries" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-50/50 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? 'visible' : ''}`}>
          <div className="section-label mx-auto mb-4">Industries</div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Industries We <span className="gradient-text">Serve</span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
            Deep domain expertise across the sectors that matter most.
          </p>
        </div>

        <div ref={gridRef} className={`grid sm:grid-cols-2 lg:grid-cols-5 gap-6 stagger-children ${gridVisible ? 'visible' : ''}`}>
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="card-hover group relative rounded-2xl overflow-hidden"
            >
              {/* Card */}
              <div className={`relative p-8 rounded-2xl bg-gradient-to-b ${industry.bgGradient} border border-gray-100/80 h-full`}>
                {/* Hover overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${industry.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${industry.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:bg-white/20 group-hover:shadow-none transition-all duration-500`}>
                    <industry.icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-white transition-colors duration-500">
                    {industry.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-500">
                    {industry.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-gray-400 group-hover:text-white/60 transition-colors duration-500">
                    <span className="text-xs font-medium">Explore</span>
                    <ArrowUpRight size={12} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
