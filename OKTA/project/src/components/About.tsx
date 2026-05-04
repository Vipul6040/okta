import { Shield, Target, Heart, CheckCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const pillars = [
  {
    icon: Shield,
    title: 'Why Choose Us',
    subtitle: 'Because we are Reliable.',
    description:
      'Okta Technologies understands clearly with the customer business requirements. We have highly skilled engineers with excellent technical knowledge and experience in using the latest software standards, tools, platforms, frameworks and technologies.',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
    points: ['Expert Engineering Team', 'Latest Technology Stack', 'Proven Track Record'],
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    icon: Target,
    title: 'Our Mission',
    subtitle: 'To Redefine your Brand.',
    description:
      'Okta Technologies aims to establish interactive platforms to work towards achieving customer goals. With healthy infrastructure and advanced software product development, we strive to offer updated application servers and cutting-edge solutions.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600',
    points: ['Customer-Centric Approach', 'Advanced Infrastructure', 'Innovation First'],
    gradient: 'from-teal-500 to-emerald-600',
  },
  {
    icon: Heart,
    title: 'What we Do',
    subtitle: 'Make our Customers Happy.',
    description:
      'At Okta Technologies we make real things happen for our customers through high quality services. We intend to give the best services on product development, IT staffing solutions, outsourcing, and upgraded infrastructure services.',
    image: 'https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=600',
    points: ['Quality Deliverables', 'End-to-End Solutions', 'Customer Satisfaction'],
    gradient: 'from-sky-500 to-cyan-600',
  },
];

export default function About() {
  const { ref: sectionRef, visible: sectionVisible } = useScrollReveal(0.05);

  return (
    <section id="about" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-50 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-20 reveal ${sectionVisible ? 'visible' : ''}`} ref={sectionRef}>
          <div className="section-label mx-auto mb-4">
            About Us
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            We are <span className="gradient-text">Okta Technologies</span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
            One of the most versatile software solutions companies, delivering excellence across every engagement.
          </p>
        </div>

        <div className="space-y-24 lg:space-y-32">
          {pillars.map((pillar, i) => {
            const isReversed = i % 2 === 1;
            return (
              <PillarCard key={pillar.title} pillar={pillar} index={i} reversed={isReversed} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PillarCard({ pillar, index, reversed }: { pillar: typeof pillars[0]; index: number; reversed: boolean }) {
  const { ref, visible } = useScrollReveal(0.15);

  return (
    <div
      ref={ref}
      className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
        visible ? (reversed ? 'reveal-right visible' : 'reveal-left visible') : (reversed ? 'reveal-right' : 'reveal-left')
      }`}
    >
      <div className={`w-full lg:w-1/2 ${reversed ? 'lg:order-2' : ''}`}>
        <div className="relative group">
          <div className={`absolute -inset-4 bg-gradient-to-br ${pillar.gradient} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl`} />
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={pillar.image}
              alt={pillar.title}
              className="w-full h-72 lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

            {/* Floating badge */}
            <div className="absolute top-6 left-6 glass rounded-xl px-4 py-2">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${pillar.gradient} flex items-center justify-center`}>
                  <pillar.icon size={16} className="text-white" />
                </div>
                <span className="text-white font-semibold text-sm">{pillar.title}</span>
              </div>
            </div>

            {/* Bottom overlay number */}
            <div className="absolute bottom-6 right-6 text-8xl font-extrabold text-white/5 leading-none">
              0{index + 1}
            </div>
          </div>
        </div>
      </div>

      <div className={`w-full lg:w-1/2 ${reversed ? 'lg:order-1' : ''}`}>
        <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${pillar.gradient} mb-6 shadow-lg`}>
          <pillar.icon size={28} className="text-white" />
        </div>
        <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">{pillar.title}</h3>
        <p className="text-cyan-600 font-semibold text-lg mb-5">{pillar.subtitle}</p>
        <p className="text-gray-600 leading-relaxed text-base lg:text-lg mb-8">{pillar.description}</p>

        <div className="space-y-3">
          {pillar.points.map((point) => (
            <div key={point} className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${pillar.gradient} flex items-center justify-center shrink-0`}>
                <CheckCircle size={14} className="text-white" />
              </div>
              <span className="text-gray-700 font-medium">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
