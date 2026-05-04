import { Users, Code, Wrench, UserSearch, Globe, Server, ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';

const services = [
  {
    icon: Users,
    title: 'IT Staffing',
    description:
      'Our consulting practice focuses on advising organizations on how best to use information technology to meet their business objectives and drive growth.',
    image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-cyan-500 to-blue-600',
    stat: '500+',
    statLabel: 'Placements',
  },
  {
    icon: Code,
    title: 'Product Development',
    description:
      'We offer Application Development Services that provide the full scope of services — development, implementation and management of enterprise solutions.',
    image: 'https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-teal-500 to-emerald-600',
    stat: '200+',
    statLabel: 'Products',
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    description:
      'Our managed services can coordinate all your efforts — sourcing products, testing your systems and maintaining them simultaneously for seamless operations.',
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-sky-500 to-cyan-600',
    stat: '99.9%',
    statLabel: 'Uptime',
  },
  {
    icon: UserSearch,
    title: 'Recruitment',
    description:
      'We identify, screen and present the best-qualified candidates for well-defined client requirements, in a timely and cost-effective manner.',
    image: 'https://images.pexels.com/photos/3184355/pexels-photo-3184355.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-amber-500 to-orange-600',
    stat: '1000+',
    statLabel: 'Hires',
  },
  {
    icon: Globe,
    title: 'Outsourcing',
    description:
      'We are uniquely positioned to provide our experience and expertise to our clients on a recruitment process outsourcing (RPO) model for optimal results.',
    image: 'https://images.pexels.com/photos/3184288/pexels-photo-3184288.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-violet-500 to-purple-600',
    stat: '50+',
    statLabel: 'Partners',
  },
  {
    icon: Server,
    title: 'Infrastructure',
    description:
      'Are you assessing or upgrading your network systems or moving legacy systems to Cloud technology? We deliver robust infrastructure solutions.',
    image: 'https://images.pexels.com/photos/3184458/pexels-photo-3184458.jpeg?auto=compress&cs=tinysrgb&w=400',
    gradient: 'from-rose-500 to-pink-600',
    stat: '24/7',
    statLabel: 'Monitoring',
  },
];

export default function Services() {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal(0.1);
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.05);

  return (
    <section id="services" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-100/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-teal-100/30 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? 'visible' : ''}`}>
          <div className="section-label mx-auto mb-4">What We Do</div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
            Comprehensive technology solutions tailored to your business needs.
          </p>
        </div>

        <div ref={gridRef} className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children ${gridVisible ? 'visible' : ''}`}>
          {services.map((service) => (
            <div
              key={service.title}
              className="card-hover group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100/80"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />

                {/* Icon overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon size={22} className="text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-white font-extrabold text-xl">{service.stat}</div>
                    <div className="text-gray-300 text-xs">{service.statLabel}</div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
                    {service.title}
                  </h3>
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-cyan-50 group-hover:text-cyan-600 transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </div>

              {/* Bottom gradient bar */}
              <div className={`h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
