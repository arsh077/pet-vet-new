import React from 'react';
import { BIO_TEXT } from '../constants';
import { Quote } from 'lucide-react';

const About: React.FC = () => {
  const paragraphs = BIO_TEXT.split('\n\n');

  return (
    <section id="bio" className="py-24 bg-slate-900 border-y border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
             <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-500/20 rounded-full blur-xl"></div>
                <img 
                    src="https://picsum.photos/600/600?grayscale" 
                    alt="Josh Millerd RVT" 
                    className="relative z-10 rounded-2xl border border-slate-700 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full object-cover aspect-square"
                />
                <div className="absolute bottom-6 left-6 z-20 bg-slate-950/90 border border-slate-800 backdrop-blur p-4 rounded-xl">
                    <p className="text-white font-bold">Josh Millerd</p>
                    <p className="text-brand-400 text-xs">Founder & RVT</p>
                </div>
             </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Meet The Founder</h2>
            <div className="space-y-6 text-slate-300 leading-relaxed">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            
            <div className="mt-10 p-6 bg-slate-950 rounded-xl border border-slate-800 relative">
                <Quote className="absolute top-6 left-6 text-brand-900 w-8 h-8" />
                <p className="relative z-10 italic text-slate-400 pl-4 border-l-2 border-brand-500">
                    "My goal in creating Pet n' Vet was to fill a void by allowing me to provide a link in animal health care, connecting pet owners and veterinarians."
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
