import { Link } from 'react-router-dom';
import { Linkedin, Facebook, Twitter, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact', to: '/contact' },
  ],
  Services: [
    { label: 'IT Staffing', to: '/services' },
    { label: 'Product Development', to: '/services' },
    { label: 'Maintenance & Support', to: '/services' },
    { label: 'Recruitment', to: '/services' },
    { label: 'Outsourcing', to: '/services' },
    { label: 'Infrastructure', to: '/services' },
  ],
  Industries: [
    { label: 'Healthcare', to: '/industries' },
    { label: 'Financial Services', to: '/industries' },
    { label: 'Retail', to: '/industries' },
    { label: 'Telecommunications', to: '/industries' },
    { label: 'Manufacturing', to: '/industries' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-slate-900 text-gray-400 overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-cyan-500 to-teal-500 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
                <span className="text-white font-extrabold text-sm">O</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg tracking-tight leading-none">
                  Okta<span className="gradient-text">Tech</span>
                </span>
                <span className="text-[9px] text-gray-500 tracking-widest uppercase leading-none mt-0.5">Technologies</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Your vision is our mission. Delivering reliable technology solutions that drive business growth and innovation.
            </p>
            <div className="flex gap-2">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Twitter, label: 'Twitter' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center hover:bg-gradient-to-br hover:from-cyan-500 hover:to-teal-500 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
                  aria-label={label}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-5 flex items-center gap-2">
                <div className="w-1 h-4 rounded-full bg-gradient-to-b from-cyan-400 to-teal-500" />
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-400 hover:text-cyan-400 transition-colors duration-200 flex items-center gap-1.5 group"
                    >
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} Okta Technologies. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
