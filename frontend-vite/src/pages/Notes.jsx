import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataProvider';
import ScrambleHeading from '../components/ScrambleHeading';
import Footer from '../components/Footer';

export default function Notes() {
    const { data, loading } = useData();
    const { notes = [] } = data || {};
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

    if (loading) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-white">Loading Notes...</div>;

    return (
        <div className="min-h-screen bg-[#0b1120] text-slate-300 pt-32 relative overflow-hidden flex flex-col">

            {/* Scroll Progress Indicator */}
            <div className="fixed top-20 left-0 w-full z-[60] bg-[#0f172a]/95 backdrop-blur-md border-y border-slate-800/80 flex items-center px-4 md:px-8 py-2.5 text-xs font-mono text-slate-400 shadow-xl">
                <span className="text-[#a3e635] font-bold mr-4">-&gt; {scrollPercent}%</span>
                <div className="flex-1 h-[26px] bg-[#1e293b] rounded-sm relative overflow-hidden flex items-center border border-slate-700/50">
                    <div className="absolute top-0 left-0 h-full bg-[#2563eb] transition-all duration-100" style={{ width: `${Math.max(scrollPercent, 2)}%` }}></div>
                    <span className="relative z-10 px-2 text-white">{'{home}{notes}_'}</span>
                </div>
            </div>

            {/*'flex-grow' pushes the Footer to the absolute bottom of the screen */}
            <div className="max-w-7xl mx-auto relative z-10 flex-grow w-full px-6 pb-24">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center justify-center gap-3">
                        <ScrambleHeading tag="span" text="Study" /> <span className="text-[#38bdf8]">Notes</span>
                    </h1>
                    <p className="text-slate-400 mt-4">Academic resources and reference materials.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {notes.length > 0 ? notes.map((note) => (
                        <div key={note.id} className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 hover:border-[#38bdf8]/50 transition-all">
                            <h2 className="text-xl font-bold text-white mb-6">{note.title}</h2>
                            {note.pdf_file ? (
                                <a href={note.pdf_file} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center text-xs font-bold text-white bg-[#2563eb] hover:bg-blue-700 px-4 py-2.5 rounded transition-all"
                                >
                                    VIEW PDF
                                </a>
                            ) : (
                                <span className="text-xs text-slate-600 italic">No PDF attached</span>
                            )}
                        </div>
                    )) : (
                        <p className="col-span-full text-center text-slate-500 font-mono bg-[#1e293b]/20 p-8 rounded-xl border border-slate-800">
                            No study notes found in the database.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}