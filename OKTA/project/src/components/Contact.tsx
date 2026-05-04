import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';
import Map from './Map';

export default function Contact() {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal(0.1);
  const { ref: contentRef, visible: contentVisible } = useScrollReveal(0.05);

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-50 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className={`text-center mb-16 reveal ${headerVisible ? 'visible' : ''}`}>
          <div className="section-label mx-auto mb-4">Contact</div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
            Ready to transform your business? Reach out and let's start the conversation.
          </p>
        </div>

        <div ref={contentRef} className={`grid lg:grid-cols-2 gap-12 lg:gap-16 ${contentVisible ? 'reveal visible' : 'reveal'}`}>
          {/* Left column */}
          <div className="space-y-6">
            {/* US Office */}
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 hero-gradient" />
              <div className="absolute inset-0 animate-shimmer" />
              <div className="relative p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <MapPin size={18} className="text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white">U.S. Headquarters</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 group">
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                      <MapPin size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">4080 McGinnis Ferry Rd, Suite 1005</p>
                      <p className="text-gray-400 text-sm">Alpharetta, GA 30005</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                      <Phone size={16} className="text-cyan-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">+1 (770) 524-4670</p>
                      <p className="text-gray-400 text-sm">+1 (470) 208-2747</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                      <Mail size={16} className="text-cyan-400" />
                    </div>
                    <p className="font-medium text-white">info@oktatech.com</p>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                      <Clock size={16} className="text-cyan-400" />
                    </div>
                    <p className="text-gray-400">Mon - Fri: 9:00 AM - 6:00 PM EST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* India Office */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                  <MapPin size={18} className="text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">India Office</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-teal-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-700">12-1-530/21 Anand Nagar, Bandlaguda</p>
                    <p className="text-gray-500 text-sm">Hyderabad 500068</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-teal-600 shrink-0" />
                  <p className="text-gray-700">+91 8179249307</p>
                </div>
              </div>
            </div>

            {/* Leaflet Map */}
            <Map />
          </div>

          {/* Contact Form */}
          <div className="relative">
            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-xl border border-gray-100/80">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                  <MessageSquare size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Send us a Message</h3>
                  <p className="text-gray-400 text-sm">We'll get back to you within 24 hours</p>
                </div>
              </div>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white outline-none transition-all duration-300"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white outline-none transition-all duration-300"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white outline-none transition-all duration-300"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white outline-none transition-all duration-300"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Interest</label>
                  <select className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white outline-none transition-all duration-300">
                    <option value="">Select a service</option>
                    <option>IT Staffing</option>
                    <option>Product Development</option>
                    <option>Maintenance & Support</option>
                    <option>Recruitment</option>
                    <option>Outsourcing</option>
                    <option>Infrastructure</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white outline-none transition-all duration-300 resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full py-4 text-base gap-2">
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
