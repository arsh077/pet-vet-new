import React from 'react';
import { SERVICES } from '../constants';
import { Stethoscope, HeartHandshake, Home, Briefcase } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Stethoscope: <Stethoscope className="w-8 h-8" />,
  HeartHandshake: <HeartHandshake className="w-8 h-8" />,
  Home: <Home className="w-8 h-8" />,
  Hospital: <Briefcase className="w-8 h-8" />
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Comprehensive Care</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">We provide a link in animal health care, connecting pet owners and veterinarians. Specializing in older pets and those with special medical needs.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:border-brand-500/50 transition-all hover:bg-slate-800/50 group">
              <div className="mb-6 p-4 bg-slate-950 rounded-xl inline-block text-brand-500 group-hover:text-brand-300 group-hover:scale-110 transition-all border border-slate-800">
                {iconMap[service.icon]}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;