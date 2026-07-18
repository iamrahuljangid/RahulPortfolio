import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataProvider';
import ScrambleHeading from '../components/ScrambleHeading';
import { normalizeLineBreaks } from '../utils/textUtils';

export default function Projects() {
    const { data, loading, error } = useData();
    const { projects = [] } = data || {};

    const [visibleCount, setVisibleCount] = useState(4);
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
                    if (clampedPercent !== lastPercent) { setScrollPercent(clampedPercent); lastPercent = clampedPercent; }
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLoadMore = () => setVisibleCount((prev) => prev + 4);

    const fadeUpVariant = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    if (loading) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-white">Loading Projects...</div>;
    if (error) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-red-400">Error: {error}</div>;

    const displayedProjects = projects.slice(0, visibleCount);

    return (
        <div className="min-h-screen bg-[#0b1120] text-slate-300 pt-32 pb-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
            <div className="fixed top-20 left-0 w-full z-[60] bg-[#0f172a]/95 backdrop-blur-md border-y border-slate-800/80 flex items-center px-4 md:px-8 py-2.5 text-xs font-mono text-slate-400 shadow-xl">
                <span className="text-[#a3e635] font-bold mr-4">-&gt; {scrollPercent}%</span>
                <div className="flex-1 h-[26px] bg-[#1e293b] rounded-sm relative overflow-hidden flex items-center border border-slate-700/50">
                    <div className="absolute top-0 left-0 h-full bg-[#2563eb] transition-all duration-100" style={{ width: `${Math.max(scrollPercent, 2)}%` }}></div>
                    <span className="relative z-10 px-2 text-white">{'{home}{projects}_'}</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center justify-center gap-3">
                        <ScrambleHeading tag="span" text="Featured" /> <span className="text-[#38bdf8]">Projects</span>
                    </h1>
                </motion.div>

                <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {displayedProjects.length > 0 ? displayedProjects.map((project) => {
                        let techList = [];
                        if (typeof project.technologies === 'string' && project.technologies) {
                            // Strict filtering to drop empty strings caused by trailing database commas
                            techList = project.technologies.split(',').map(t => t.trim()).filter(Boolean).map(t => ({ name: t }));
                        } else if (Array.isArray(project.technologies)) {
                            techList = project.technologies.map(tech =>
                                typeof tech === 'string' ? { name: tech.trim() } : { name: tech.name || null }
                            );
                        }

                        return (
                            <motion.div key={project.id} variants={fadeUpVariant} className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 hover:border-[#38bdf8]/50 transition-all duration-300 flex flex-col">
                                {project.image && (
                                    <div className="overflow-hidden rounded-xl mb-6">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-56 object-cover transform hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                )}

                                <h2 className="text-2xl font-bold text-white mb-4">{project.title}</h2>
                                <p className="text-slate-400 mb-6 flex-grow whitespace-pre-wrap">{normalizeLineBreaks(project.description)}</p>

                                {techList.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {techList.map((tech, i) => tech.name && (
                                            <span key={i} className="px-3 py-1 bg-slate-800 text-[#38bdf8] text-xs font-mono rounded">{tech.name}</span>
                                        ))}
                                    </div>
                                )}
                                {/* Source Code and Live Demo Buttons */}
                                <div className="flex gap-3 mt-auto pt-6">
                                    {project.github_link && (
                                        <a
                                            href={project.github_link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`View source code for ${project.title}`}
                                            className="flex-1 text-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-300 bg-slate-800/50 border border-slate-700 rounded-lg hover:bg-slate-700 hover:text-white transition-all duration-300"
                                        >
                                            Source Code
                                        </a>
                                    )}
                                    {project.live_link && (
                                        <a
                                            href={project.live_link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`View live demo for ${project.title}`}
                                            className="flex-1 text-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#2563eb] border border-[#2563eb] rounded-lg hover:bg-[#1d4ed8] hover:border-[#1d4ed8] transition-all duration-300 shadow-[0_0_10px_rgba(37,99,235,0.3)]"
                                        >
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        );
                    }) : (
                        <p className="text-center text-slate-500 font-mono bg-[#1e293b]/20 p-8 rounded-xl border border-slate-800 col-span-2">
                            No projects found.
                        </p>
                    )}
                </motion.div>

                {projects.length > visibleCount && (
                    <div className="flex justify-center mt-16">
                        <button onClick={handleLoadMore} className="px-8 py-3 bg-[#2563eb] text-white rounded-lg hover:bg-[#1d4ed8] transition-all">
                            Load More
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}