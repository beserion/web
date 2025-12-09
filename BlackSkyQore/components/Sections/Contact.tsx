import React, { useState } from 'react';
import SectionWrapper from '../UI/SectionWrapper';
import { Mail, MapPin, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([
          { 
            name: formData.name, 
            email: formData.email, 
            message: formData.message,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) {
        console.error('Supabase error:', error);
      }

      const subject = `Contact Request from ${formData.name}`;
      const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
      const mailtoLink = `mailto:invest@blackskyqore.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoLink;
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
      
    } catch (err) {
      console.error('Submission error:', err);
      setSubmitError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  return (
    <SectionWrapper id="contact" className="bg-white dark:bg-bsq-midnight border-t border-bsq-pearl dark:border-white/5">
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-bsq-midnight dark:text-white mb-4">
          Let’s Build the Future Together
        </h2>
        <p className="text-bsq-slate dark:text-bsq-pearl text-lg px-4">
          Reach out to our team for partnership opportunities or investor relations.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 md:gap-12 max-w-5xl mx-auto">
        <div className="flex-1 space-y-6 md:space-y-8 p-4 md:p-6">
           <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-bsq-cloud dark:hover:bg-white/5 transition-colors">
             <div className="w-12 h-12 rounded-full bg-bsq-blue/10 flex items-center justify-center text-bsq-blue shrink-0">
               <Mail className="w-6 h-6" />
             </div>
             <div>
               <h4 className="text-lg font-bold text-bsq-midnight dark:text-white mb-1">Email Us</h4>
               <a href="mailto:invest@blackskyqore.com" className="text-bsq-slate dark:text-bsq-pearl hover:text-bsq-blue transition-colors break-all">
                 invest@blackskyqore.com
               </a>
             </div>
           </div>
           
           <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-bsq-cloud dark:hover:bg-white/5 transition-colors">
             <div className="w-12 h-12 rounded-full bg-bsq-blue/10 flex items-center justify-center text-bsq-blue shrink-0">
               <MapPin className="w-6 h-6" />
             </div>
             <div>
               <h4 className="text-lg font-bold text-bsq-midnight dark:text-white mb-1">Global HQ</h4>
               <p className="text-bsq-slate dark:text-bsq-pearl">
                 İstanbul, Türkiye
               </p>
             </div>
           </div>
        </div>

        <div className="flex-1 bg-bsq-cloud dark:bg-white/5 p-6 md:p-8 rounded-2xl border border-bsq-pearl dark:border-white/10 relative overflow-hidden">
          
          {isSuccess ? (
            <div className="absolute inset-0 bg-white dark:bg-bsq-midnight z-10 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
              <div className="w-16 h-16 bg-bsq-emerald/10 rounded-full flex items-center justify-center mb-4 text-bsq-emerald">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-bsq-midnight dark:text-white mb-2">Message Logged!</h3>
              <p className="text-bsq-slate dark:text-bsq-pearl mb-6">
                Your details have been saved to our database and your email client has been opened.
              </p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="px-6 py-2 bg-bsq-pearl dark:bg-white/10 hover:bg-bsq-pearl/80 rounded-lg text-bsq-midnight dark:text-white font-medium transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : null}

          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-bsq-slate dark:text-bsq-pearl mb-2">Full Name</label>
              <div className="relative">
                <input 
                  type="text" 
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-4 md:py-3 rounded-lg bg-white dark:bg-bsq-midnight border ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-bsq-pearl dark:border-bsq-slate/40 focus:ring-bsq-blue'} focus:ring-2 focus:border-transparent outline-none transition-all dark:text-white`}
                  placeholder="John Doe"
                />
                {errors.name && <AlertCircle className="absolute right-3 top-4 md:top-3.5 w-5 h-5 text-red-500" />}
              </div>
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-bsq-slate dark:text-bsq-pearl mb-2">Email Address</label>
              <div className="relative">
                <input 
                  type="email" 
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-4 md:py-3 rounded-lg bg-white dark:bg-bsq-midnight border ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-bsq-pearl dark:border-bsq-slate/40 focus:ring-bsq-blue'} focus:ring-2 focus:border-transparent outline-none transition-all dark:text-white`}
                  placeholder="john@company.com"
                />
                {errors.email && <AlertCircle className="absolute right-3 top-4 md:top-3.5 w-5 h-5 text-red-500" />}
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-bsq-slate dark:text-bsq-pearl mb-2">Message</label>
              <div className="relative">
                <textarea 
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg bg-white dark:bg-bsq-midnight border ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-bsq-pearl dark:border-bsq-slate/40 focus:ring-bsq-blue'} focus:ring-2 focus:border-transparent outline-none transition-all dark:text-white resize-none`}
                  placeholder="How can we help you?"
                />
                {errors.message && <AlertCircle className="absolute right-3 top-3.5 w-5 h-5 text-red-500" />}
              </div>
              {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
            </div>

            {submitError && <p className="text-red-500 text-sm text-center">{submitError}</p>}

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 bg-bsq-blue hover:bg-blue-600 text-white font-bold rounded-lg transition-colors shadow-lg shadow-bsq-blue/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Saving...
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;