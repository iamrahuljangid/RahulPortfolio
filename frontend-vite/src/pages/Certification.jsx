import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataProvider';
import ScrambleHeading from '../components/ScrambleHeading';

export default function Certifications() {
    const { data, loading, error } = useData();
    const { certifications } = data;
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

    const fadeUpVariant = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    if (loading) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-white">Loading...</div>;
    if (error) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-red-400">Error: {error}</div>;

    return (
        <div className="min-h-screen bg-[#0b1120] text-slate-300 pt-32 pb-24 px-6 relative overflow-hidden">

            {/* Scroll Progress Indicator Bar */}
            <div className="fixed top-20 left-0 w-full z-[60] bg-[#0f172a]/95 backdrop-blur-md border-y border-slate-800/80 flex items-center px-4 md:px-8 py-2.5 text-xs font-mono text-slate-400 shadow-xl">
                <span className="text-[#a3e635] font-bold mr-4">-&gt; {scrollPercent}%</span>
                <div className="flex-1 h-[26px] bg-[#1e293b] rounded-sm relative overflow-hidden flex items-center border border-slate-700/50">
                    <div className="absolute top-0 left-0 h-full bg-[#2563eb] transition-all duration-100" style={{ width: `${Math.max(scrollPercent, 2)}%` }}></div>
                    <span className="relative z-10 px-2 text-white">{'{home}{certifications}_'}</span>
                </div>
            </div>

            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center justify-center gap-3">
                        <ScrambleHeading tag="span" text="Professional" /> <span className="text-[#38bdf8]">Certificates</span>
                    </h1>
                </motion.div>

                <motion.div initial="hidden" animate="visible" variants={fadeUpVariant} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {certifications && certifications.length > 0 ? (
                        certifications.map((cert) => (
                            <div
                                key={cert.id}
                                className="flex items-start gap-4 bg-[#1e293b]/40 border border-slate-800 rounded-xl p-6 hover:border-[#38bdf8]/50 hover:bg-[#1e293b]/70 transition-all duration-300 group"
                            >
                                <div className="text-[#38bdf8] mt-1 shrink-0 group-hover:scale-110 transition-transform duration-300">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="w-9 h-9"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-base leading-snug group-hover:text-[#38bdf8] transition-colors duration-300">{cert.name}</h3>
                                    <p className="text-slate-400 text-sm mt-1">{cert.issuer}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="col-span-2 text-center text-slate-500">No certifications found.</p>
                    )}
                </motion.div>
            </div>
        </div>
    );
}