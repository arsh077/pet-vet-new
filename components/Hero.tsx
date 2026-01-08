import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-20 pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-brand-300 text-sm font-medium mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
          Serving San Diego County for 18+ Years
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight max-w-4xl mx-auto">
          Professional Veterinary <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-indigo-400">Care in Your Home</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Filling the void between veterinary hospitals and home. We specialize in medical diagnostics, hospice care, and professional pet sitting for complex needs.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})} className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-semibold text-lg transition-all shadow-lg shadow-brand-900/40 flex items-center gap-2 group">
            Book a Consultation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})} className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-full font-semibold text-lg transition-all">
            View Services
          </button>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-8 text-slate-400 text-sm font-medium">
            <div className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-500 w-5 h-5" /> Licensed RVT
            </div>
            <div className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-500 w-5 h-5" /> Bonded & Insured
            </div>
            <div className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-500 w-5 h-5" /> Vet Recommended
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
