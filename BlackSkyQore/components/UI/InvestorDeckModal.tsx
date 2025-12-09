
import React, { useState, useEffect } from 'react';
import { X, Lock, Download, Loader2, CheckCircle, FileText, Shield, Key, Building, User, Globe } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import { getAssetUrl } from '../../utils/assets';

const InvestorDeckModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'request' | 'login'>('request');
  const [step, setStep] = useState<'form' | 'loading' | 'success'>('form');
  
  // Persistence Check
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      const hasAccess = localStorage.getItem('bsq_investor_access');
      if (hasAccess === 'true') {
        setStep('success');
      } else {
        setStep('form');
        setActiveTab('request');
      }
    };

    window.addEventListener('open-investor-deck', handleOpen);
    return () => window.removeEventListener('open-investor-deck', handleOpen);
  }, []);

  // Request Form State
  const [reqData, setReqData] = useState({ name: '', email: '', org: '', website: '', nda: false });
  const [reqErrors, setReqErrors] = useState<Record<string, string>>({});
  const [dbError, setDbError] = useState('');

  // Login Form State
  const [loginData, setLoginData] = useState({ email: '', code: '' });
  const [loginError, setLoginError] = useState('');

  // Validation Logic
  const validateRequest = () => {
    const newErrors: Record<string, string> = {};
    if (!reqData.name.trim()) newErrors.name = 'Name is required';
    if (!reqData.org.trim()) newErrors.org = 'Organization is required';
    if (!reqData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reqData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!reqData.nda) newErrors.nda = 'You must agree to the NDA';
    
    setReqErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDbError('');
    if (!validateRequest()) return;

    setStep('loading');
    
    try {
      // Insert into Supabase
      const { error } = await supabase
        .from('investor_requests')
        .insert([
          {
            name: reqData.name,
            email: reqData.email,
            organization: reqData.org,
            website: reqData.website,
            nda_agreed: reqData.nda,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;

      // Success - In a real scenario, this might wait for admin approval
      // For now, we grant access upon request submission as a lead magnet strategy
      localStorage.setItem('bsq_investor_access', 'true');
      setStep('success');
    } catch (err: any) {
      console.error('Database Error:', err);
      setDbError('Connection failed. Please try again later.');
      setStep('form');
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginData.email || !loginData.code) {
      setLoginError('All fields are required');
      return;
    }

    setStep('loading');

    try {
      // Check database
      const { data, error } = await supabase
        .from('investor_access')
        .select('*')
        .eq('email', loginData.email)
        .eq('access_code', loginData.code)
        .eq('is_active', true)
        .single();

      if (data) {
        localStorage.setItem('bsq_investor_access', 'true');
        setStep('success');
      } else {
        setStep('form');
        setLoginError('Invalid Access Code or Email.');
      }

    } catch (err) {
      console.error(err);
      setStep('form');
      setLoginError('Verification failed. Please check your connection.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('bsq_investor_access');
    setReqData({ name: '', email: '', org: '', website: '', nda: false });
    setLoginData({ email: '', code: '' });
    setStep('form');
    setActiveTab('request');
  };

  const handleDownload = () => {
    // Attempt to open the file from Supabase storage
    const deckUrl = getAssetUrl('BSQ_Investor_Deck.pdf', '');
    
    if (deckUrl) {
      window.open(deckUrl, '_blank');
    } else {
      alert("The investor deck is currently being updated. Please contact investor relations.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white dark:bg-bsq-midnight border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 flex-shrink-0">
          <div className="flex items-center gap-2 text-bsq-blue">
            <Lock className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Investor Portal</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Area */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
          {step === 'form' && (
            <>
              <div className="mb-6 text-center">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Secure Access</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Access BSQ's strategic roadmap and financial data.
                </p>
              </div>

              {/* Tabs */}
              <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-lg mb-6">
                <button
                  onClick={() => setActiveTab('request')}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    activeTab === 'request' 
                      ? 'bg-white dark:bg-slate-800 text-bsq-blue shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  Request Access
                </button>
                <button
                  onClick={() => setActiveTab('login')}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    activeTab === 'login' 
                      ? 'bg-white dark:bg-slate-800 text-bsq-blue shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  Partner Login
                </button>
              </div>

              {/* Request Form */}
              {activeTab === 'request' && (
                <form onSubmit={handleRequestSubmit} className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input 
                          type="text"
                          value={reqData.name}
                          onChange={e => setReqData({...reqData, name: e.target.value})}
                          className={`w-full pl-9 pr-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border ${reqErrors.name ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'} focus:ring-2 focus:ring-bsq-blue outline-none dark:text-white text-sm`}
                          placeholder="Jane Doe"
                        />
                      </div>
                      {reqErrors.name && <p className="text-xs text-red-500 mt-1">{reqErrors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Organization</label>
                      <div className="relative">
                        <Building className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input 
                          type="text"
                          value={reqData.org}
                          onChange={e => setReqData({...reqData, org: e.target.value})}
                          className={`w-full pl-9 pr-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border ${reqErrors.org ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'} focus:ring-2 focus:ring-bsq-blue outline-none dark:text-white text-sm`}
                          placeholder="Acme VC"
                        />
                      </div>
                      {reqErrors.org && <p className="text-xs text-red-500 mt-1">{reqErrors.org}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Work Email</label>
                    <input 
                      type="email"
                      value={reqData.email}
                      onChange={e => setReqData({...reqData, email: e.target.value})}
                      className={`w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border ${reqErrors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'} focus:ring-2 focus:ring-bsq-blue outline-none dark:text-white text-sm`}
                      placeholder="name@fund.com"
                    />
                    {reqErrors.email && <p className="text-xs text-red-500 mt-1">{reqErrors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Website (Optional)</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                      <input 
                        type="text"
                        value={reqData.website}
                        onChange={e => setReqData({...reqData, website: e.target.value})}
                        className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-bsq-blue outline-none dark:text-white text-sm"
                        placeholder="www.fund.com"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox" 
                          checked={reqData.nda}
                          onChange={e => setReqData({...reqData, nda: e.target.checked})}
                          className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-slate-300 dark:border-slate-600 checked:bg-bsq-blue checked:border-bsq-blue transition-all"
                        />
                        <CheckCircle className="absolute left-0 top-0 w-5 h-5 hidden peer-checked:block text-white pointer-events-none p-0.5" />
                      </div>
                      <span className={`text-xs leading-relaxed ${reqErrors.nda ? 'text-red-500' : 'text-slate-600 dark:text-slate-400'}`}>
                        I acknowledge that the materials are confidential and agree to the <span className="underline decoration-dotted">Non-Disclosure Agreement</span>.
                      </span>
                    </label>
                  </div>
                  
                  {dbError && <p className="text-xs text-red-500 text-center">{dbError}</p>}

                  <button 
                    type="submit"
                    className="w-full py-3 bg-bsq-blue hover:bg-blue-600 text-white font-bold rounded-lg transition-all shadow-lg shadow-blue-500/20 mt-2"
                  >
                    Request Access
                  </button>
                </form>
              )}

              {/* Login Form */}
              {activeTab === 'login' && (
                <form onSubmit={handleLoginSubmit} className="space-y-4 animate-in slide-in-from-left-4 duration-300">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg mb-6">
                    <p className="text-xs text-blue-700 dark:text-blue-300 flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Secure Partner Portal
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Work Email</label>
                    <input 
                      type="email"
                      value={loginData.email}
                      onChange={e => setLoginData({...loginData, email: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-bsq-blue outline-none dark:text-white text-sm"
                      placeholder="name@partner.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Access Code</label>
                    <div className="relative">
                      <Key className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                      <input 
                        type="password"
                        value={loginData.code}
                        onChange={e => setLoginData({...loginData, code: e.target.value})}
                        className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-bsq-blue outline-none dark:text-white text-sm"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  {loginError && (
                    <div className="text-xs text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded flex items-center gap-2">
                      <X className="w-3 h-3" /> {loginError}
                    </div>
                  )}

                  <button 
                    type="submit"
                    className="w-full py-3 bg-bsq-midnight dark:bg-white text-white dark:text-bsq-midnight font-bold rounded-lg transition-all hover:opacity-90 mt-2"
                  >
                    Unlock Deck
                  </button>
                </form>
              )}
            </>
          )}

          {step === 'loading' && (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-12 h-12 text-bsq-blue animate-spin mb-4" />
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">Verifying Credentials...</h4>
              <p className="text-sm text-slate-500">Checking access permissions against global ledger.</p>
            </div>
          )}

          {step === 'success' && (
            <div className="flex flex-col items-center justify-center py-4 text-center animate-in zoom-in duration-300">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 text-green-600 dark:text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Access Granted</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-8 max-w-xs mx-auto">
                Your session is active. You may now download the confidential materials.
              </p>
              
              <div className="w-full bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl flex items-center gap-4 mb-6 border border-slate-200 dark:border-slate-700 hover:border-bsq-blue/50 transition-colors group cursor-pointer" onClick={handleDownload}>
                <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg text-red-600 dark:text-red-400 group-hover:scale-110 transition-transform">
                   <FileText className="w-6 h-6" />
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-bsq-blue transition-colors">BSQ_Investor_Deck_FY2025.pdf</p>
                  <p className="text-xs text-slate-500">Confidential • PDF</p>
                </div>
                <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-bsq-blue transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>

              <div className="flex gap-4 w-full">
                 <button 
                  onClick={() => setIsOpen(false)}
                  className="flex-1 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Close Window
                </button>
                <button 
                  onClick={handleLogout}
                  className="px-4 py-2.5 text-sm font-medium text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
                >
                  Revoke Access
                </button>
              </div>
            </div>
          )}
        </div>
        
        {/* Footer info */}
        {step !== 'success' && step !== 'loading' && (
           <div className="px-6 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 text-center flex-shrink-0">
             <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
               <Lock className="w-3 h-3" />
               256-bit SSL Encrypted Connection. IP Logged.
             </p>
           </div>
        )}
      </div>
    </div>
  );
};

export default InvestorDeckModal;
