import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataProvider';
import SkillIcon from '../components/SkillIcon';
import ScrambleHeading from '../components/ScrambleHeading';

const getTabIcon = (categoryName) => {
    const lower = categoryName.toLowerCase();
    if (lower.includes('programming') || lower.includes('language')) return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />;
    if (lower.includes('front')) return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />;
    if (lower.includes('back')) return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />;
    if (lower.includes('cloud') || lower.includes('deploy')) return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />;
    return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />;
};

export default function Skills() {
    const { data, loading, error } = useData();
    const { skills } = data;
    const [activeTab, setActiveTab] = useState('');
    const [scrollPercent, setScrollPercent] = useState(0);

    const skillCategories = useMemo(() => {
        if (!skills || skills.length === 0) return [];
        const groups = {};
        skills.forEach(skill => {
            const cat = skill.category || 'Other';
            if (!groups[cat]) groups[cat] = [];
            groups[cat].push({ name: skill.name, icon: skill.icon || '<>' });
        });
        const categoriesArray = Object.keys(groups).map(key => ({ title: key, skills: groups[key] }));
        categoriesArray.sort((a, b) => {
            const titleA = a.title.toLowerCase();
            const titleB = b.title.toLowerCase();
            if (titleA.includes('frontend')) return -1;
            if (titleB.includes('frontend')) return 1;
            return a.title.localeCompare(b.title);
        });
        return categoriesArray;
    }, [skills]);

    useEffect(() => {
        if (skillCategories.length > 0 && !activeTab) {
            setActiveTab(skillCategories[0].title);
        }
    }, [skillCategories, activeTab]);

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollTop = window.scrollY || document.documentElement.scrollTop;
                    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                    setScrollPercent(maxScroll > 0 ? Math.round((scrollTop / maxScroll) * 100) : 0);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (loading) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-slate-300 font-mono">Loading...</div>;
    if (error) return <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-red-400 font-mono">{error}</div>;

    const activeCategoryData = skillCategories.find(cat => cat.title === activeTab);

    return (
        <div className="min-h-screen bg-[#0b1120] pt-32 pb-24 px-6 relative overflow-hidden font-sans">
            <div className="fixed top-20 left-0 w-full z-[60] bg-[#0f172a]/95 backdrop-blur-md border-y border-slate-800/80 flex items-center px-4 md:px-8 py-2.5 text-xs font-mono text-slate-400 shadow-xl">
                <span className="text-[#a3e635] font-bold mr-4">-&gt; {scrollPercent}%</span>
                <div className="flex-1 h-[26px] bg-[#1e293b] rounded-sm relative overflow-hidden flex items-center border border-slate-700/50">
                    <div className="absolute top-0 left-0 h-full bg-[#2563eb] transition-all duration-100" style={{ width: `${Math.max(scrollPercent, 2)}%` }}></div>
                    <span className="relative z-10 px-2 text-white">{'{home}{about me}{skills}_'}</span>
                </div>
            </div>

            <div className="max-w-6xl mx-auto relative z-10 flex flex-col gap-6 mt-4">

                {/*Added Uniform Animated Heading */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center justify-center gap-3">
                        <ScrambleHeading tag="span" text="Technical" /> <span className="text-[#38bdf8]">Skills</span>
                    </h1>
                </motion.div>

                {skillCategories.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#0f172a] border border-slate-800 rounded-xl p-2 flex flex-wrap md:flex-nowrap items-center gap-2 overflow-x-auto max-w-6xl mx-auto w-full">
                        {skillCategories.map((cat, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveTab(cat.title)}
                                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 flex-shrink-0 md:flex-1 ${activeTab === cat.title ? 'bg-[#2563eb] text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-[#1e293b]'}`}
                            >
                                <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">{getTabIcon(cat.title)}</svg>
                                {cat.title}
                            </button>
                        ))}
                    </motion.div>
                )}

                <motion.div className="bg-transparent border border-slate-800 rounded-2xl p-8 md:p-10 min-h-[350px] max-w-6xl mx-auto w-full">
                    <h3 className="text-xl md:text-2xl font-bold text-[#38bdf8] mb-8 capitalize">{activeTab}</h3>
                    <AnimatePresence mode="wait">
                        <motion.div key={activeTab} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                            {activeCategoryData?.skills.map((skill, index) => (
                                <div key={index} className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center gap-5 hover:bg-[#1e293b]/60 transition-colors duration-300 group cursor-default shadow-sm">
                                    <div className="w-14 h-14 rounded-full bg-[#0f172a] border border-slate-700 flex items-center justify-center shadow-inner text-[#38bdf8] group-hover:border-[#38bdf8]/50 transition-all duration-300">
                                        <SkillIcon name={skill.name} iconKey={skill.icon} />
                                    </div>
                                    <span className="text-slate-200 font-semibold text-sm text-center">{skill.name}</span>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}