import React, { useState, useEffect } from 'react';
import { Lead } from '../types';
import { Link } from 'react-router-dom';
import { LayoutDashboard, LogOut, CheckCircle, Trash2, Mail, Lock, User } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    // Check if logged in (simulated session)
    const session = sessionStorage.getItem('pnv_admin_session');
    if (session === 'true') {
      setIsAuthenticated(true);
      loadLeads();
    }
  }, []);

  const loadLeads = () => {
    const stored = localStorage.getItem('pnv_leads');
    if (stored) {
      setLeads(JSON.parse(stored));
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mockup auth
    if (email.toLowerCase() === 'admin@petnvetss.com' && password === 'admin123') { 
      sessionStorage.setItem('pnv_admin_session', 'true');
      setIsAuthenticated(true);
      loadLeads();
    } else {
      alert('Invalid Email or Password.\nHint: admin@petnvetss.com / admin123');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('pnv_admin_session');
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  const deleteLead = (id: string) => {
    if (confirm('Delete this lead?')) {
        const updated = leads.filter(l => l.id !== id);
        setLeads(updated);
        localStorage.setItem('pnv_leads', JSON.stringify(updated));
    }
  };

  const toggleStatus = (id: string) => {
    const updated = leads.map(l => {
        if (l.id === id) {
            return { ...l, status: l.status === 'New' ? 'Contacted' : 'New' as const };
        }
        return l;
    });
    setLeads(updated);
    localStorage.setItem('pnv_leads', JSON.stringify(updated));
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
          {/* Decorative background blur */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-brand-500/10 rounded-full blur-[50px] pointer-events-none" />
          
          <div className="text-center mb-8 relative z-10">
            <h1 className="text-2xl font-bold text-white">Staff Login</h1>
            <p className="text-slate-400 mt-2">Access client inquiries and leads</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4 relative z-10">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 ml-1">Email Address</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                  placeholder="admin@petnvetss.com"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors"
                  placeholder="admin123"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-brand-900/20 mt-2"
            >
              Access Dashboard
            </button>
          </form>
          
          <div className="mt-6 text-center relative z-10">
            <Link to="/" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Back to Website</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="text-brand-500" />
          <span className="font-bold text-white hidden sm:inline">Pet n' Vet Admin</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm text-slate-400 hover:text-white transition-colors">View Site</Link>
          <button onClick={handleLogout} className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors bg-red-400/10 px-3 py-1.5 rounded-lg border border-red-400/20">
            <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
            <div>
                <h2 className="text-3xl font-bold text-white">Leads & Inquiries</h2>
                <p className="text-slate-400 mt-1">Manage incoming messages from the contact form.</p>
            </div>
            <div className="text-sm bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
                Total Leads: <span className="font-bold text-brand-400">{leads.length}</span>
            </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/50 border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold">Client</th>
                  <th className="p-4 font-semibold">Pet(s)</th>
                  <th className="p-4 font-semibold">Message</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {leads.length === 0 ? (
                    <tr>
                        <td colSpan={6} className="p-12 text-center text-slate-500">
                            No leads found. Submissions from the contact form will appear here.
                        </td>
                    </tr>
                ) : (
                    leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-800/50 transition-colors group">
                        <td className="p-4">
                        <button 
                            onClick={() => toggleStatus(lead.id)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                                lead.status === 'New' 
                                ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20' 
                                : 'bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20'
                            }`}
                        >
                            {lead.status}
                        </button>
                        </td>
                        <td className="p-4 text-sm text-slate-400 whitespace-nowrap">
                            {new Date(lead.date).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                            <div className="font-medium text-white">{lead.name}</div>
                            <a href={`mailto:${lead.email}`} className="text-xs text-brand-400 hover:underline flex items-center gap-1 mt-1">
                                <Mail size={12} /> {lead.email}
                            </a>
                            <div className="text-xs text-slate-500 mt-0.5">{lead.phone}</div>
                        </td>
                        <td className="p-4 text-slate-300">{lead.petName}</td>
                        <td className="p-4 text-sm text-slate-400 max-w-xs truncate" title={lead.message}>
                            {lead.message}
                        </td>
                        <td className="p-4 text-right">
                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                    onClick={() => toggleStatus(lead.id)}
                                    title="Mark as Contacted"
                                    className="p-2 text-slate-400 hover:text-green-400 hover:bg-slate-800 rounded-lg transition-colors"
                                >
                                    <CheckCircle size={18} />
                                </button>
                                <button 
                                    onClick={() => deleteLead(lead.id)}
                                    title="Delete Lead"
                                    className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </td>
                    </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;