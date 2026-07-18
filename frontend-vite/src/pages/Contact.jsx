import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { useData } from '../context/DataProvider';
import ScrambleHeading from '../components/ScrambleHeading';

export default function Contact() {
    const { data } = useData();
    const { about } = data;

    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [scrollPercent, setScrollPercent] = useState(0);

    useEffect(() => {
        let ticking = false;
        let lastPercent = 0;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollTop = window.scrollY || document.documentElement.scrollTop;
                    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                    const percent = maxScroll > 0 ? Math.round((scrollTop / maxScroll) * 100) : 0;
                    const clampedPercent = Math.min(100, Math.max(0, percent));
                    if (clampedPercent !== lastPercent) {
                        setScrollPercent(clampedPercent);
                        lastPercent = clampedPercent;
                    }
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
            setErrorMsg('Name, Email, and Message fields are required.');
            setStatus('error');
            return;
        }
        setStatus('loading');
        setErrorMsg('');

        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

            await axios.post(`${API_URL}/api/contact/`, formData); // Yahan API_URL use karo

            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            console.error("Submission Error:", err);
            setErrorMsg('Server connection failed. Check if Django is running at port 8000.');
            setStatus('error');
        }
    };

    // Animation Variants from Home.jsx
    const fadeUpVariant = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };
    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    };

    // Updated input class from Home.jsx
    const inputClass = "w-full bg-[#0f172a] border border-slate-700 text-slate-200 placeholder-slate-600 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8]/50 transition-all duration-300";

    return (
        <div className="min-h-screen bg-[#0b1120] text-slate-300 font-sans relative overflow-hidden">

            {/* Scroll Progress Indicator Bar */}
            <div className="fixed top-20 left-0 w-full z-[60] bg-[#0f172a]/95 backdrop-blur-md border-y border-slate-800/80 flex items-center px-4 md:px-8 py-2.5 text-xs font-mono text-slate-400 shadow-xl">
                <span className="text-[#a3e635] font-bold mr-4">-&gt; {scrollPercent}%</span>
                <div className="flex-1 h-[26px] bg-[#1e293b] rounded-sm relative overflow-hidden flex items-center border border-slate-700/50">
                    <div className="absolute top-0 left-0 h-full bg-[#2563eb] transition-all duration-100" style={{ width: `${Math.max(scrollPercent, 2)}%` }}></div>
                    <span className="relative z-10 px-2 text-white">{'{home}{contact}_'}</span>
                </div>
            </div>

            {/* Main Content Container matching Home.jsx padding */}
            <div className="pt-36 pb-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="relative">

                    {/* Header Section */}
                    <motion.div variants={fadeUpVariant} className="text-center mb-16">
                        <motion.div variants={fadeUpVariant} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 mb-6">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">Available for Work</span>
                        </motion.div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                            <ScrambleHeading tag="span" text="Let's Work" /> <span className="text-[#38bdf8]">Together</span>
                        </h1>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

                        {/* LEFT SIDE: DYNAMIC INFO CARDS */}
                        <motion.div variants={staggerContainer} className="lg:col-span-5 space-y-4">
                            <motion.div variants={fadeUpVariant} className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 flex items-center gap-5 hover:border-[#38bdf8]/40 transition-all duration-300">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex justify-center items-center text-[#38bdf8]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <div>
                                    <h3 className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">Email</h3>
                                    <p className="text-slate-300 text-sm font-medium">{about?.email || 'Loading...'}</p>
                                </div>
                            </motion.div>

                            <motion.div variants={fadeUpVariant} className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 flex items-center gap-5 hover:border-[#38bdf8]/40 transition-all duration-300">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex justify-center items-center text-[#38bdf8]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <div>
                                    <h3 className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">Phone</h3>
                                    <p className="text-slate-300 text-sm font-medium">{about?.phone || 'Loading...'}</p>
                                </div>
                            </motion.div>

                            <motion.div variants={fadeUpVariant} className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 flex items-center gap-5 hover:border-[#38bdf8]/40 transition-all duration-300">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex justify-center items-center text-[#38bdf8]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <div>
                                    <h3 className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">Location</h3>
                                    <p className="text-slate-300 text-sm font-medium">{about?.location || 'Loading...'}</p>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* RIGHT SIDE: CONTACT FORM */}
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} viewport={{ once: true }} className="lg:col-span-7 bg-[#1e293b]/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-xl">
                            <AnimatePresence mode="wait">
                                {status === 'success' ? (
                                    <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center text-center py-12">
                                        <h3 className="text-2xl font-bold text-white mb-3">Message Sent Successfully</h3>
                                        <p className="text-slate-400 text-sm mb-8 max-w-sm">Thank you for reaching out. I will respond within 24 hours.</p>
                                        <button onClick={() => setStatus('idle')} className="px-6 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm font-medium transition-colors">
                                            Send another message
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit} className="space-y-5">
                                        <div className="mb-2"><h3 className="text-xl font-bold text-white">Send Your Message</h3></div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="name" className="block text-xs font-mono text-slate-500 mb-1.5 uppercase tracking-widest">Name <span className="text-red-400">*</span></label>
                                                <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" className={inputClass} required />
                                            </div>
                                            <div>
                                                <label htmlFor="email" className="block text-xs font-mono text-slate-500 mb-1.5 uppercase tracking-widest">Email Address <span className="text-red-400">*</span></label>
                                                <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your.email@gmail.com" className={inputClass} required />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="subject" className="block text-xs font-mono text-slate-500 mb-1.5 uppercase tracking-widest">Subject</label>
                                            <input id="subject" type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Project collaboration..." className={inputClass} />
                                        </div>
                                        <div>
                                            <label htmlFor="message" className="block text-xs font-mono text-slate-500 mb-1.5 uppercase tracking-widest">Message <span className="text-red-400">*</span></label>
                                            <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Write your message here..." rows={5} className={`${inputClass} resize-none`} required />
                                        </div>

                                        <AnimatePresence>
                                            {status === 'error' && (
                                                <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-400 text-sm bg-red-900/10 border border-red-800/30 rounded-xl px-4 py-3 font-mono">
                                                    {errorMsg}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <button type="submit" disabled={status === 'loading'} className="w-full flex items-center justify-center h-12 rounded-xl font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] text-sm">
                                            {status === 'loading' ? 'Sending...' : 'Send Message'}
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </motion.section>
            </div>
        </div>
    );
}