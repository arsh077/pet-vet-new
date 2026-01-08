import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

interface DisplayCardProps {
  text: string;
  author: string;
  title?: string;
  className?: string;
}

const DisplayCard: React.FC<DisplayCardProps> = ({
  text,
  author,
  title,
  className = "",
}) => {
  return (
    <div
      className={`
        relative flex flex-col justify-between rounded-xl border border-slate-800 
        bg-slate-900/40 backdrop-blur-sm px-6 py-6 transition-all duration-700 
        hover:border-slate-600 hover:bg-slate-900/60
        group overflow-hidden
        ${className}
      `}
    >
      {/* Gradient Overlay Effect matching the requested theme */}
      <div className="absolute -right-1 top-[-5%] h-[110%] w-[80%] bg-gradient-to-l from-slate-950/50 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-4">
          <span className="relative inline-flex items-center justify-center rounded-full bg-brand-900/30 p-2 text-brand-400 mb-3 border border-brand-500/20">
            <Quote className="size-4" />
          </span>
          <div className="flex gap-1 text-yellow-500/80 mb-2">
            {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
          </div>
        </div>
        
        <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light flex-grow">
          {text}
        </p>
        
        <div className="mt-auto border-t border-slate-800/50 pt-4">
            <p className="text-lg font-medium text-brand-500">{author}</p>
            <p className="text-xs text-slate-500">{title || "Valued Client"}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-950 relative overflow-hidden">
        {/* Background ambient light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[30rem] bg-brand-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
             Client Success Stories
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Trusted by pet owners and veterinarians across San Diego for handling complex medical needs with compassion.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, index) => (
            <DisplayCard 
                key={t.id}
                text={t.text}
                author={t.author}
                title={t.title}
                // We add a subtle skew to the container for style, but keep the card straight for readability
                // or we apply the specific border styles from the request
                className={index % 2 === 0 ? "hover:-translate-y-1" : "hover:-translate-y-1 translate-y-2"}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;