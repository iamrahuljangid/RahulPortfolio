import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataProvider';
import ScrambleHeading from '../components/ScrambleHeading';
import { normalizeLineBreaks } from '../utils/textUtils';

export default function About() {
    const { data, loading, error } = useData();
    const [scrollPercent, setScrollPercent] = useState(0);

    const aboutData = data?.about || null;
    const educationData = data?.education || [];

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

    const fadeUpVariant = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    if (loading) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-white">Loading System...</div>;
    if (error) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-red-400">Error: {error}</div>;

    return (
        <div className="min-h-screen bg-[#0b1120] text-slate-300 pt-32 pb-24 px-6 relative overflow-hidden font-sans">
            {/* Scroll Progress Indicator */}
            <div className="fixed top-20 left-0 w-full z-[60] bg-[#0f172a]/95 backdrop-blur-md border-y border-slate-800/80 flex items-center px-4 md:px-8 py-2.5 text-xs font-mono text-slate-400 shadow-xl">
                <span className="text-[#a3e635] font-bold mr-4">-&gt; {scrollPercent}%</span>
                <div className="flex-1 h-[26px] bg-[#1e293b] rounded-sm relative overflow-hidden flex items-center border border-slate-700/50 shadow-inner">
                    <div className="absolute top-0 left-0 h-full bg-[#2563eb] transition-all duration-100 ease-out" style={{ width: `${Math.max(scrollPercent, 2)}%` }}></div>
                    <span className="relative z-10 px-2 text-white truncate w-full drop-shadow-md">{'{home}{about}_'}</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div initial="hidden" animate="visible" variants={fadeUpVariant} className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center justify-center gap-3">
                        <ScrambleHeading tag="span" text="My Professional" /> <span className="text-[#38bdf8]">Side</span>
                    </h1>
                </motion.div>

                {aboutData && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                        {/* LEFT SIDE: DYNAMIC ABOUT CONTENT */}
                        <motion.div initial="hidden" animate="visible" variants={fadeUpVariant} className="lg:col-span-5 bg-[#1e293b]/40 border border-slate-800/80 rounded-2xl p-8 space-y-6 relative overflow-hidden hover:border-[#38bdf8]/40 transition-colors duration-300">

                            {/* Bio with Heading */}
                            {aboutData.bio && (
                                <div className="relative z-10">
                                    <h3 className="font-semibold text-[#38bdf8] mb-1.5 text-xs uppercase tracking-wider">About</h3>
                                    <p className="text-slate-300 leading-relaxed text-sm md:text-base whitespace-pre-wrap">{normalizeLineBreaks(aboutData.bio)}</p>
                                </div>
                            )}

                            {/* Philosophy & Background */}
                            {(aboutData.philosophy || aboutData.background) && (
                                <div className="space-y-5 pt-4 border-t border-slate-700/50 relative z-10">
                                    {aboutData.background && (
                                        <div>
                                            <h3 className="font-semibold text-[#38bdf8] mb-1.5 text-xs uppercase tracking-wider">Background</h3>
                                            <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">{normalizeLineBreaks(aboutData.background)}</p>
                                        </div>
                                    )}
                                    {aboutData.philosophy && (
                                        <div>
                                            <h3 className="font-semibold text-[#38bdf8] mb-1.5 text-xs uppercase tracking-wider">Philosophy</h3>
                                            <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">{normalizeLineBreaks(aboutData.philosophy)}</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Contact Details */}
                            <div className="space-y-4 pt-5 border-t border-slate-700/50 relative z-10">
                                {aboutData.email && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[#38bdf8] shrink-0">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-white text-xs uppercase tracking-wider">Email</h3>
                                            <p className="text-slate-400 text-sm mt-0.5">{aboutData.email}</p>
                                        </div>
                                    </div>
                                )}
                                {aboutData.phone && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[#38bdf8] shrink-0">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-white text-xs uppercase tracking-wider">Phone</h3>
                                            <p className="text-slate-400 text-sm mt-0.5">{aboutData.phone}</p>
                                        </div>
                                    </div>
                                )}
                                {aboutData.location && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[#38bdf8] shrink-0">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-white text-xs uppercase tracking-wider">Location</h3>
                                            <p className="text-slate-400 text-sm mt-0.5">{aboutData.location}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Social Links */}
                            {(aboutData.github_url || aboutData.linkedin_url || aboutData.leetcode_url) && (
                                <div className="flex gap-4 pt-5 border-t border-slate-700/50 relative z-10">
                                    {aboutData.github_url && (
                                        <a href={aboutData.github_url} target="_blank" rel="noopener noreferrer" aria-label="Visit my GitHub Profile" className="w-10 h-10 rounded-full bg-[#0f172a] border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-white transition-all shadow-md">
                                            <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                        </a>
                                    )}
                                    {aboutData.linkedin_url && (
                                        <a href={aboutData.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label="Visit my LinkedIn Profile" className="w-10 h-10 rounded-full bg-[#0f172a] border border-slate-700 flex items-center justify-center text-slate-400 hover:text-[#0a66c2] hover:border-[#0a66c2] transition-all shadow-md">
                                            <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                        </a>
                                    )}
                                    {aboutData.leetcode_url && (
                                        <a href={aboutData.leetcode_url} target="_blank" rel="noopener noreferrer" aria-label="Visit my LeetCode Profile" className="w-10 h-10 rounded-full bg-[#0f172a] border border-slate-700 flex items-center justify-center text-slate-400 hover:text-[#ffa116] hover:border-[#ffa116] transition-all shadow-md">
                                            <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.259 2.65 2.65 0 0 1 .154-.343 2.549 2.549 0 0 1 .573-.852l3.854-4.126 5.406-5.788c.54-.54.54-1.414.003-1.955a1.376 1.376 0 0 0-.962-.438h-.001Z" /></svg>
                                        </a>
                                    )}
                                </div>
                            )}

                            {/* Core Areas */}
                            {aboutData.core_areas && (
                                <div className="pt-5 border-t border-slate-700/50 relative z-10">
                                    <h3 className="font-semibold text-white mb-3 text-xs uppercase tracking-wider">Core Areas</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {(typeof aboutData.core_areas === 'string' ? aboutData.core_areas.split(',') : Array.isArray(aboutData.core_areas) ? aboutData.core_areas : []).map((area, i) => (
                                            <span key={i} className="bg-[#0f172a] text-[#38bdf8] border border-slate-700 px-3 py-1.5 rounded-md text-xs font-medium shadow-sm">{area.trim()}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Website Tech Stack */}
                            {aboutData.website_tech_stack && (
                                <div className="pt-5 border-t border-slate-700/50 relative z-10">
                                    <h3 className="font-semibold text-white mb-3 text-xs uppercase tracking-wider">Website Built With</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {(typeof aboutData.website_tech_stack === 'string' ? aboutData.website_tech_stack.split(',') : Array.isArray(aboutData.website_tech_stack) ? aboutData.website_tech_stack : []).map((tech, i) => (
                                            <span key={i} className="bg-[#0b1120] text-emerald-400 border border-emerald-900/50 px-3 py-1.5 rounded-md text-xs font-medium shadow-sm">{tech.trim()}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </motion.div>

                        {/* RIGHT SIDE: EDUCATION */}
                        <motion.div initial="hidden" animate="visible" variants={fadeUpVariant} className="lg:col-span-7 space-y-6">
                            <h3 className="text-2xl font-bold text-white mb-6"><ScrambleHeading text="Education" /></h3>

                            {educationData.length > 0 ? (
                                educationData.map((edu) => (
                                    <div key={edu.id} className="bg-[#1e293b]/40 border border-slate-800/80 rounded-2xl p-6 hover:border-slate-600 transition-colors shadow-lg">
                                        <h4 className="text-lg font-bold text-white mb-1"><ScrambleHeading text={edu.degree} /></h4>
                                        <p className="text-[#38bdf8] text-sm mb-5 font-medium">{edu.institution}</p>
                                        <div className="flex justify-between items-center text-xs font-mono text-slate-400 pt-4 border-t border-slate-700/50">
                                            <span className="bg-[#0f172a] px-3 py-1.5 rounded-full border border-slate-700">{edu.duration}</span>
                                            <span className="bg-[#0f172a] text-[#38bdf8] px-3 py-1.5 rounded-full border border-[#38bdf8]/30">{edu.score}</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="bg-[#1e293b]/30 border border-slate-800 rounded-2xl p-6 text-center">
                                    <p className="text-slate-500 font-mono text-sm">No education records found in database.</p>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
}