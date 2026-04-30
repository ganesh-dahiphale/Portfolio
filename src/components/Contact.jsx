import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const GithubIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.1 5.1 0 0 0 19 4.34a5.2 5.2 0 0 0-.5-3.32s-1.3-.4-4.2 1.55a14.6 14.6 0 0 0-8 0c-2.9-1.95-4.2-1.55-4.2-1.55a5.2 5.2 0 0 0-.5 3.32A5.1 5.1 0 0 0 4 7.8c0 5.76 3.35 6.78 6.5 7.17a4.8 4.8 0 0 0-1 3.03V22"></path>
    <path d="M9 20c-5 1.5-5-2.5-7-3"></path>
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('submitting');
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/ganeshdahiphale10@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          _subject: `New Portfolio Message from ${formData.name}`
        })
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-slate-900/30">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-cyan-400 font-mono text-xl md:text-2xl mr-2">04.</span> 
            Get In Touch
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div className="bg-slate-800/40 p-8 rounded-2xl border border-slate-700/50 hover:border-cyan-500/30 transition-colors">
              <div className="bg-cyan-500/10 w-14 h-14 rounded-full flex items-center justify-center text-cyan-400 mb-6">
                <Mail size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email Me</h3>
              <a href="mailto:ganeshdahiphale10@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors break-all">
                ganeshdahiphale10@gmail.com
              </a>
            </div>

            <div className="bg-slate-800/40 p-8 rounded-2xl border border-slate-700/50 hover:border-cyan-500/30 transition-colors">
              <div className="bg-slate-700/40 w-14 h-14 rounded-full flex items-center justify-center text-slate-300 mb-6">
                <GithubIcon size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">GitHub</h3>
              <a href="https://github.com/ganesh-dahiphale" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
                github.com/ganesh-dahiphale
              </a>
            </div>
          </motion.div>

          {/* Contact Form UI */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-slate-800/40 p-8 rounded-2xl border border-slate-700/50 relative overflow-hidden"
          >
            <form className="flex flex-col gap-6 relative z-10" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hello Ganesh, I'd like to discuss..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={status === 'submitting' || status === 'success'}
                className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2 transition-colors mt-2"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
                {status !== 'submitting' && <Send size={18} />}
              </button>
            </form>

            {/* Status Messages */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute inset-0 bg-slate-800/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center rounded-2xl"
              >
                <div className="bg-green-500/20 text-green-400 p-4 rounded-full mb-4">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-slate-400 text-center max-w-xs">
                  Thank you for reaching out. I will get back to you as soon as possible.
                </p>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute inset-0 bg-slate-800/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center rounded-2xl p-6"
              >
                <div className="bg-red-500/20 text-red-400 p-4 rounded-full mb-4">
                  <AlertCircle size={48} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Oops!</h3>
                <p className="text-slate-400 text-center max-w-xs">
                  Something went wrong while sending your message. Please try emailing me directly.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-cyan-400 hover:text-cyan-300 font-medium"
                >
                  Try Again
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
