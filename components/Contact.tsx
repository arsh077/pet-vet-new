import React, { useState } from 'react';
import { COMPANY_INFO } from '../constants';
import { Lead } from '../types';
import { Send, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    petName: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate backend delay
    setTimeout(() => {
      try {
        const newLead: Lead = {
          id: Date.now().toString(),
          ...formData,
          date: new Date().toISOString(),
          status: 'New'
        };

        const existingLeads = JSON.parse(localStorage.getItem('pnv_leads') || '[]');
        localStorage.setItem('pnv_leads', JSON.stringify([newLead, ...existingLeads]));

        setStatus('success');
        setFormData({ name: '', email: '', phone: '', petName: '', message: '' });
      } catch (err) {
        setStatus('error');
      }
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
            <p className="text-slate-400 mb-8">
              We offer a comprehensive 1-hour initial intake process to learn about your pet's routine, medical needs, and emergency protocols.
            </p>
            
            <div className="space-y-6">
                <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl">
                    <h3 className="text-white font-semibold mb-2">Service Areas</h3>
                    <p className="text-slate-400 text-sm">San Diego, Scripps Ranch, Normal Heights, University Area, and surrounding neighborhoods.</p>
                </div>
                
                <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl">
                    <h3 className="text-white font-semibold mb-2">Emergency</h3>
                    <p className="text-slate-400 text-sm">We are trained to handle medical emergencies. Please call us directly for urgent inquiries.</p>
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3">
            <div className="bg-slate-950 border border-slate-800 p-8 md:p-10 rounded-3xl shadow-2xl">
              {status === 'success' ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-400">Josh or a team member will contact you shortly.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-brand-400 hover:text-brand-300 underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-400">Your Name</label>
                      <input 
                        required
                        type="text" 
                        name="name" 
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-400">Pet Name(s)</label>
                      <input 
                        type="text" 
                        name="petName" 
                        value={formData.petName}
                        onChange={handleChange}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                        placeholder="Ratchet & Nigel"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-400">Email Address</label>
                        <input 
                            required
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                            placeholder="you@example.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-400">Phone Number</label>
                        <input 
                            required
                            type="tel" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                            placeholder="(619) 000-0000"
                        />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">How can we help?</label>
                    <textarea 
                        required
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                        placeholder="Tell us about your pet's needs (medical, sitting, hospice)..."
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-brand-900/40 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                        <>
                            <Loader2 className="animate-spin w-5 h-5" />
                            Sending...
                        </>
                    ) : (
                        'Send Inquiry'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
