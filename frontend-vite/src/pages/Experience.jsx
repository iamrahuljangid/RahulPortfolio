import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useData } from '../context/DataProvider';
import ScrambleHeading from '../components/ScrambleHeading';
import { normalizeLineBreaks } from '../utils/textUtils';

export default function Experience() {
    const { data, loading, error } = useData();
    const experiences = data?.experience || data?.experiences || [];

    const [scrollPercent, setScrollPercent] = useState(0);

    // Scroll Progress logic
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
        handleScroll(); // Initialize on mount
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start center", "end center"] });
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
    const dotY = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

    const fadeUpVariant = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    // Helper to extract just the year for the bottom pill
    const getYear = (dateString) => {
        if (!dateString) return 'Present';
        return new Date(dateString).getFullYear();
    };

    if (loading) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-white font-mono">Loading Experience...</div>;
    if (error) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-red-500 font-mono">Error: {error}</div>;

    return (
        <div className="min-h-screen bg-[#0b1120] text-slate-300 pt-32 pb-24 px-6 relative overflow-hidden font-sans" ref={sectionRef}>

            {/* Scroll Progress Indicator Bar */}
            <div className="fixed top-20 left-0 w-full z-[60] bg-[#0f172a]/95 backdrop-blur-md border-y border-slate-800/80 flex items-center px-4 md:px-8 py-2.5 text-xs font-mono text-slate-400 shadow-xl">
                <span className="text-[#a3e635] font-bold mr-4">-&gt; {scrollPercent}%</span>
                <div className="flex-1 h-[26px] bg-[#1e293b] rounded-sm relative overflow-hidden flex items-center border border-slate-700/50 shadow-inner">
                    <div className="absolute top-0 left-0 h-full bg-[#2563eb] transition-all duration-100 ease-out" style={{ width: `${Math.max(scrollPercent, 2)}%` }}></div>
                    <span className="relative z-10 px-2 text-white truncate w-full drop-shadow-md">{'{home}{experience}_'}</span>
                </div>
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-24 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center justify-center gap-3">
                        <ScrambleHeading tag="span" text="Work" /> <span className="text-[#38bdf8]">Experience</span>
                    </h1>
                </motion.div>

                {/* Alternating Timeline Container */}
                <div className="relative">
                    {/* Vertical Center Line */}
                    <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-slate-800"></div>

                    {/* Glowing Follower Dot */}
                    <motion.div
                        className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-30 pointer-events-none"
                        style={{ top: dotY, backgroundColor: "#38bdf8", boxShadow: "0 0 10px 3px rgba(56,189,248,0.9)", marginTop: "-8px" }}
                    />

                    {experiences.length > 0 ? experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id || index}
                            variants={fadeUpVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="flex flex-col md:flex-row justify-between items-center w-full mb-12 relative"
                        >
                            {/* Card Container - Alternates Left/Right but content stays left-aligned */}
                            <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${index % 2 !== 0 ? 'md:order-2 md:pl-8' : 'md:pr-8'}`}>
                                <div className="bg-[#111827]/80 backdrop-blur-sm border border-slate-800/80 rounded-2xl p-6 md:p-8 hover:border-slate-700 transition-colors duration-300 shadow-xl relative text-left">

                                    {/* Top Section: Number Box & Titles */}
                                    <div className="flex items-center gap-4 mb-5 w-full">
                                        <div className="w-12 h-12 shrink-0 bg-[#1e293b] rounded-xl flex items-center justify-center text-[#38bdf8] font-bold text-xl shadow-inner border border-slate-800">
                                            {index + 1}
                                        </div>
                                        {/* min-w-0 prevents flex items from overflowing and enables truncate to work */}
                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-bold text-white text-lg md:text-xl leading-tight truncate block w-full" title={exp.title}>
                                                {exp.title}
                                            </h3>
                                            <p className="text-slate-500 text-sm mt-1 truncate block w-full" title={exp.company}>
                                                {exp.company}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <p className="text-slate-300 text-sm md:text-[15px] leading-relaxed mb-6 whitespace-pre-wrap">
                                        {normalizeLineBreaks(exp.description)}
                                    </p>

                                    {/* Bottom Year Pill */}
                                    <div>
                                        <span className="inline-flex items-center justify-center bg-transparent border border-slate-700 text-slate-400 px-5 py-1.5 rounded-full text-xs font-mono">
                                            {getYear(exp.start_date)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Spacer */}
                            <div className="hidden md:block w-[10%] order-1" />
                        </motion.div>
                    )) : (
                        <div className="bg-[#1e293b]/30 border border-slate-800 rounded-2xl p-6 text-center max-w-lg mx-auto">
                            <p className="text-slate-500 font-mono text-sm">No experience records found in database.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}