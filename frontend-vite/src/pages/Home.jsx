import gsap from 'gsap';
import { ScrambleTextPlugin } from 'gsap/dist/ScrambleTextPlugin';
gsap.registerPlugin(ScrambleTextPlugin);
import { motion, useScroll, useTransform, useInView, useSpring, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo, useRef } from 'react';
import axios from 'axios';
import profileImg from '../assets/profile.webp';
import SkillIcon from '../components/SkillIcon';
import { useData } from '../context/DataProvider'; //Global Data imported
import { normalizeLineBreaks } from '../utils/textUtils';
import Typewriter from '../components/Typewriter';

const getTabIcon = (categoryName) => {
    const lower = categoryName.toLowerCase();
    if (lower.includes('programming') || lower.includes('language')) return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />;
    if (lower.includes('front')) return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />;
    if (lower.includes('back')) return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />;
    if (lower.includes('cloud') || lower.includes('deploy')) return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />;
    return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />;
};

const ScrambleHeading = ({ text, className, tag: Tag = "span" }) => {
    const textRef = useRef(null);
    const isInView = useInView(textRef, { once: true, margin: "-10% 0px" });
    useEffect(() => {
        if (isInView) {
            const tween = gsap.to(textRef.current, {
                duration: 1.2,
                scrambleText: { text: text, chars: "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%", revealDelay: 0.2 },
            });
            return () => tween.kill();
        }
    }, [text, isInView]);
    return <Tag ref={textRef} className={className}></Tag>;
};

const ScrambleProjectTitle = ({ title, className }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
    useEffect(() => {
        if (title && isInView) {
            const tween = gsap.to(ref.current, {
                duration: 1.5,
                scrambleText: { text: title, chars: "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$@%", revealDelay: 0.3 },
            });
            return () => tween.kill();
        }
    }, [title, isInView]);
    return <h3 ref={ref} className={className}></h3>;
};

const ExperienceTimeline = ({ expData, fadeUpVariant }) => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start center", "end center"] });
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
    const dotY = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
    return (
        <div ref={sectionRef} className="relative max-w-4xl mx-auto">
            <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-slate-800"></div>
            <motion.div
                className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-30 pointer-events-none"
                style={{ top: dotY, backgroundColor: "#38bdf8", boxShadow: "0 0 10px 3px rgba(56,189,248,0.9), 0 0 25px 8px rgba(56,189,248,0.4)", marginTop: "-8px" }}
            >
                <div className="absolute left-1/2 -translate-x-1/2 w-0.5 rounded-full" style={{ bottom: "100%", height: "40px", background: "linear-gradient(to top, rgba(56,189,248,0.8), transparent)" }} />
            </motion.div>
            {expData && expData.map((exp, index) => (
                <motion.div key={exp.id || index} variants={fadeUpVariant} className="flex flex-col md:flex-row justify-between items-start md:items-center w-full mb-12 relative">
                    <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                        <div className="bg-[#1e293b]/40 border border-slate-800/80 rounded-2xl p-6 hover:border-[#38bdf8]/40 transition-colors duration-300 group">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-slate-800 rounded-lg flex justify-center items-center text-blue-400 text-lg font-bold">{index + 1}</div>
                                <div>
                                    <h3 className="font-bold text-white text-lg">{exp.title}</h3>
                                    <p className="text-slate-500 text-xs mt-0.5">{exp.company}</p>
                                </div>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6 whitespace-pre-wrap">{normalizeLineBreaks(exp.description)}</p>
                            <div className="flex justify-between items-center">
                                <span className="bg-[#0f172a] border border-slate-700 text-slate-400 px-3 py-1 rounded-full text-xs font-mono">{exp.start_date ? exp.start_date.split('-')[0] : ''}</span>
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block w-[10%] order-1" />
                    <div className={`hidden md:block w-[45%] ${index % 2 !== 0 ? 'md:order-0' : ''}`} />
                </motion.div>
            ))}
        </div>
    );
};

const Home = () => {
    const { data } = useData();
    const {
        projects = [],
        about: aboutData = null,
        education: eduData = [],
        experiences: expData = [],
        skills: fetchedSkills = [],
        certifications = []
    } = data || {};

    const [scrollPercent, setScrollPercent] = useState(0);
    const [currentPath, setCurrentPath] = useState('{intro}_');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [currentSection, setCurrentSection] = useState('intro');

    const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [contactStatus, setContactStatus] = useState('idle');
    const [contactError, setContactError] = useState('');

    const displaySections = ['intro', 'about me', 'skills', 'tech stack', 'projects', 'experience', 'certifications', 'contact'];
    const [activeSkillTab, setActiveSkillTab] = useState('');

    const skillCategories = useMemo(() => {
        if (!fetchedSkills || fetchedSkills.length === 0) return [];
        const groups = {};
        fetchedSkills.forEach(skill => {
            const cat = skill.category || 'Other';
            if (!groups[cat]) { groups[cat] = []; }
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
    }, [fetchedSkills]);

    useEffect(() => { if (skillCategories.length > 0 && !activeSkillTab) setActiveSkillTab(skillCategories[0].title); }, [skillCategories, activeSkillTab]);

    useEffect(() => {
        const pathMap = {
            'home': '{intro}_',
            'about': '{intro}{about me}_',
            'skills': '{intro}{about me}{skills}_',
            'portfolio-tech': '{intro}{about me}{skills}{tech stack}_',
            'projects': '{intro}{about me}{skills}{tech stack}{projects}_',
            'experience': '{intro}{about me}{skills}{tech stack}{projects}{experience}_',
            'certifications': '{intro}{about me}{skills}{tech stack}{projects}{experience}{certifications}_',
            'contact': '{intro}{about me}{skills}{tech stack}{projects}{experience}{certifications}{contact}_'
        };
        const observerOptions = { root: null, rootMargin: '-40% 0px -60% 0px', threshold: 0 };
        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    const finalSection = id === 'home' ? 'intro' : id === 'about' ? 'about me' : id === 'portfolio-tech' ? 'tech stack' : id;
                    setCurrentSection(finalSection);
                    setCurrentPath(pathMap[id]);
                }
            });
        };
        const observer = new IntersectionObserver(observerCallback, observerOptions);

        const sectionIds = ['home', 'about', 'skills', 'portfolio-tech', 'projects', 'experience', 'certifications', 'contact'];
        sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
        const handleBottomScroll = () => {
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
                setCurrentSection('contact'); setCurrentPath(pathMap['contact']);
            }
        };
        window.addEventListener('scroll', handleBottomScroll, { passive: true });
        return () => { observer.disconnect(); window.removeEventListener('scroll', handleBottomScroll); };
    }, []);

    useEffect(() => {
        let ticking = false; let lastPercent = 0;
        const handleScrollPercent = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollTop = window.scrollY || document.documentElement.scrollTop;
                    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
                    const percent = scrollHeight > 0 ? Math.round((scrollTop / scrollHeight) * 100) : 0;
                    const clampedPercent = Math.min(100, Math.max(0, percent));
                    if (clampedPercent !== lastPercent) { setScrollPercent(clampedPercent); lastPercent = clampedPercent; }
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScrollPercent, { passive: true });
        handleScrollPercent();
        return () => window.removeEventListener('scroll', handleScrollPercent);
    }, []);

    const handleContactChange = (e) => setContactForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const handleContactSubmit = async (e) => {
        e.preventDefault();
        if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
            setContactError('Name, Email, and Message fields are required.');
            setContactStatus('error');
            return;
        }
        setContactStatus('loading');
        setContactError('');

        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            await axios.post(`${API_URL}/api/contact/`, contactForm);
            setContactStatus('success');
            setContactForm({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            console.error("Home Contact Error:", err);
            setContactError('Unable to connect to the server. Please ensure Django is running.');
            setContactStatus('error');
        }
    };

    const activeCategoryData = skillCategories.find(cat => cat.title === activeSkillTab);
    const toolingCategory = skillCategories.find(cat => cat.title.toLowerCase().includes('tool') || cat.title.toLowerCase().includes('ai'));

    const fadeUpVariant = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } };
    const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
    const inputClass = "w-full bg-[#0f172a] border border-slate-700 text-slate-200 placeholder-slate-600 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8]/50 transition-all duration-300";

    return (
        <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-[#0b1120] text-slate-300 font-sans selection:bg-blue-500/30 overflow-x-hidden relative"
        >
            <div className="fixed top-20 left-0 w-full max-w-[100vw] z-[60] bg-[#0f172a]/95 backdrop-blur-md border-y border-slate-800/80 flex justify-between items-center px-4 md:px-8 py-2 text-xs md:text-sm font-mono text-slate-400 shadow-xl">
                <div className="flex items-center gap-3 md:gap-4 flex-1 pr-4 overflow-hidden">
                    <span className="text-[#a3e635] font-bold shrink-0 min-w-[45px] text-right">-&gt; {scrollPercent}%</span>
                    <div className="flex-1 h-[26px] bg-[#1e293b] rounded-sm relative overflow-hidden flex items-center border border-slate-700/50 shadow-inner">
                        <div className="absolute top-0 left-0 h-full bg-[#2563eb] transition-all duration-100 ease-out" style={{ width: `${Math.max(scrollPercent, 2)}%` }}></div>
                        <span className="relative z-10 px-2 text-white truncate w-full drop-shadow-md">{currentPath}</span>
                    </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 relative">
                    <span className="hidden md:block whitespace-nowrap">{scrollPercent === 100 ? 'complete' : `${100 - scrollPercent}% remaining`}</span>
                    <button aria-label="Toggle navigation sections" onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="bg-[#1e293b] hover:bg-[#334155] text-slate-300 p-1.5 rounded transition-colors flex items-center justify-center border border-slate-700">
                        <svg className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </button>
                    <AnimatePresence>
                        {isDropdownOpen && (
                            <motion.div initial={{ opacity: 0, y: -10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.95 }} transition={{ duration: 0.2 }} className="absolute top-full right-0 mt-3 w-56 bg-[#0f172a] border border-slate-700 rounded-md shadow-2xl overflow-hidden py-1 z-50 flex flex-col font-sans">
                                {displaySections.map((sec) => {
                                    const isActive = (sec === currentSection);
                                    const linkTarget = sec === 'intro' ? 'home' : sec === 'about me' ? 'about' : sec === 'tech stack' ? 'portfolio-tech' : sec;
                                    return (
                                        <a key={sec} href={`#${linkTarget}`} onClick={() => { setIsDropdownOpen(false); setCurrentSection(sec); }} className={`px-4 py-2.5 text-sm capitalize flex justify-between items-center transition-colors ${isActive ? 'bg-[#2563eb] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
                                            <span>{sec}</span>{isActive && <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_5px_white]"></span>}
                                        </a>
                                    );
                                })}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* 1. HERO SECTION */}
            <section id="home" className="relative min-h-[100vh] flex items-center pt-36 pb-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
                <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-16">
                    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="w-full lg:w-[55%] space-y-6 text-center lg:text-left relative z-10 flex flex-col justify-center mt-10 md:mt-0">
                        <motion.div variants={fadeUpVariant} className="inline-flex items-center self-center lg:self-start text-xs sm:text-sm font-medium text-slate-400">
                            <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse shadow-[0_0_8px_#34d399]"></span> Hey, I'm Rahul
                        </motion.div>

                        {/*Typewriter Effect Added Here */}
                        <motion.div variants={fadeUpVariant} className="text-xl sm:text-2xl md:text-3xl text-[#38bdf8] font-semibold h-[40px] flex items-center justify-center lg:justify-start">
                            <Typewriter
                                words={[
                                    "Rahul Kumar Jangid",
                                    "AI-Assisted Developer",
                                    "Bilingual Prompt Engineering",
                                    "Building Tech Solutions"
                                ]}
                                typingSpeed={80}
                                deletingSpeed={40}
                                pauseTime={2000}
                            />
                        </motion.div>

                        <motion.h1 variants={fadeUpVariant} className="text-5xl sm:text-6xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-blue-500 to-emerald-400 bg-clip-text text-transparent">
                            Web Developer
                        </motion.h1>
                        <motion.p variants={fadeUpVariant} className="text-base text-slate-400 leading-relaxed max-w-lg mx-auto lg:mx-0 pt-2">
                            I am a developer who does more than just write code; I craft intelligent technological solutions. My specialism lies in leveraging AI tools to accelerate the software development lifecycle, whilst utilising optimised prompt engineering in both English and Hindi to extract the best possible results from AI models. I am adept at developing scalable, high-impact applications that deliver real-world value.
                        </motion.p>
                        <motion.div variants={fadeUpVariant} className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                            <a href="#contact" className="inline-flex items-center justify-center h-11 px-6 rounded-md font-medium text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                                Get in Touch
                            </a>
                            {aboutData?.resume ? (
                                <a
                                    href={aboutData.resume}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center h-11 px-6 rounded-md font-medium text-slate-300 border border-slate-700 hover:bg-slate-800 transition-colors gap-2"
                                >
                                    Download Resume
                                </a>
                            ) : (
                                <button
                                    disabled
                                    className="inline-flex items-center justify-center h-11 px-6 rounded-md font-medium text-slate-600 border border-slate-800 cursor-not-allowed"
                                >
                                    Resume Loading...
                                </button>
                            )}
                        </motion.div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: "easeOut", delay: 0.2 }} className="w-full lg:w-[45%] flex justify-center lg:justify-end relative items-center mt-10 lg:mt-0">
                        <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-blue-600/20 blur-[100px] rounded-full animate-pulse"></div>
                        <div className="relative w-72 h-72 md:w-[350px] md:h-[350px] rounded-full p-2 border-2 border-slate-700/80 bg-[#1e293b]/50 backdrop-blur-md shadow-2xl hover:scale-105 hover:border-[#38bdf8]/50 transition-all duration-500 cursor-pointer group">
                            <img src={profileImg} loading="lazy" alt="Rahul Kumar Jangid" className="w-full h-full object-cover rounded-full object-[50%_20%] group-hover:brightness-110 transition-all duration-500" />
                            <div className="absolute bottom-4 right-4 bg-[#0f172a] border border-slate-700 px-3 py-1.5 rounded-full text-xs text-emerald-400 font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">~ ./profile.sh _</div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 2. ABOUT SECTION */}
            <section id="about" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-slate-800/50 relative">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}>
                    <motion.div variants={fadeUpVariant} className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                            <ScrambleHeading tag="span" text="My Professional" /> <span className="text-[#38bdf8]">Side</span>
                        </h2>
                    </motion.div>
                    {aboutData && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            <motion.div variants={fadeUpVariant} className="lg:col-span-5 bg-[#1e293b]/40 border border-slate-800/80 rounded-2xl p-8 space-y-6 relative overflow-hidden hover:border-[#38bdf8]/40 transition-colors duration-300">
                                {aboutData.bio && (
                                    <div className="relative z-10">
                                        <h3 className="font-semibold text-[#38bdf8] mb-1.5 text-xs uppercase tracking-wider">About</h3>
                                        <p className="text-slate-300 leading-relaxed text-sm md:text-base whitespace-pre-wrap">{normalizeLineBreaks(aboutData.bio)}</p>
                                    </div>
                                )}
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
                            <motion.div variants={fadeUpVariant} className="lg:col-span-7 space-y-6">
                                <h3 className="text-2xl font-bold text-white mb-6">
                                    <ScrambleHeading tag="span" text="Academic" /> <span className="text-[#38bdf8]">Education</span>
                                </h3>
                                {eduData && eduData.length > 0 ? (
                                    eduData.map((edu) => (
                                        <div key={edu.id} className="bg-[#1e293b]/40 border border-slate-800/80 rounded-2xl p-6 hover:border-slate-600 transition-colors shadow-lg">
                                            <h4 className="text-lg font-bold text-white mb-1"><ScrambleHeading tag="span" text={edu.degree} /></h4>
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
                </motion.div>
            </section>

            {/* 3. SKILLS SECTION */}
            <section id="skills" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-slate-800/50 relative">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}>
                    <motion.div variants={fadeUpVariant} className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                            <ScrambleHeading tag="span" text="Technical" /> <span className="text-[#38bdf8]">Skills</span>
                        </h2>
                    </motion.div>

                    {skillCategories.length > 0 && (
                        <div className="flex flex-col gap-6 max-w-5xl mx-auto">
                            <motion.div variants={fadeUpVariant} className="bg-[#0f172a] border border-slate-800 rounded-xl p-2 flex flex-wrap md:flex-nowrap items-center gap-2 overflow-x-auto">
                                {skillCategories.map((cat, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveSkillTab(cat.title)}
                                        className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 flex-shrink-0 md:flex-1 ${activeSkillTab === cat.title
                                            ? 'bg-[#2563eb] text-white shadow-md'
                                            : 'text-slate-400 hover:text-slate-200 hover:bg-[#1e293b]'
                                            }`}
                                    >
                                        <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            {getTabIcon(cat.title)}
                                        </svg>
                                        {cat.title}
                                    </button>
                                ))}
                            </motion.div>

                            <motion.div variants={fadeUpVariant} className="bg-transparent border border-slate-800 rounded-2xl p-8 md:p-10 min-h-[350px]">
                                <h3 className="text-xl md:text-2xl font-bold text-[#38bdf8] mb-8 capitalize">{activeSkillTab}</h3>
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeSkillTab}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -15 }}
                                        transition={{ duration: 0.3 }}
                                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
                                    >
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

                            {toolingCategory && toolingCategory.title !== activeSkillTab && (
                                <motion.div variants={fadeUpVariant} className="bg-[#1e293b]/30 border border-slate-800 rounded-2xl p-8 md:p-10 mt-2 text-center">
                                    <h3 className="text-xl font-bold text-white mb-8">{toolingCategory.title}</h3>
                                    <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
                                        {toolingCategory.skills.map((skill, index) => (
                                            <span key={index} className="px-5 py-2.5 rounded-full bg-[#0f172a] border border-slate-700 text-slate-300 text-sm font-medium hover:border-[#38bdf8] hover:text-[#38bdf8] transition-all cursor-default shadow-sm">
                                                {skill.name}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    )}
                </motion.div>
            </section>

            {/* 4. PORTFOLIO TECH STACK SECTION */}
            <section id="portfolio-tech" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-slate-800/50 relative min-h-[400px]">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                            <ScrambleHeading tag="span" text="Portfolio" /> <span className="text-[#38bdf8]">Tech Stack</span>
                        </h2>
                        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
                            An overview of the technologies, databases, and deployment platforms used to design, build, and host this interactive portfolio website.
                        </p>

                        {/* Domain Link Badge */}
                        <motion.a
                            href="https://rahulportfolio-gules.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#0f172a] border border-slate-700/80 rounded-full text-[#38bdf8] text-sm font-mono hover:bg-[#1e293b] hover:border-[#38bdf8]/50 hover:shadow-[0_0_15px_rgba(56,189,248,0.2)] transition-all duration-300"
                        >
                            <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                            rahulportfolio-gules.vercel.app
                        </motion.a>
                    </div>

                    {/* Adjusted Grid from 3 columns to 4 columns for the new Deployment card */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">

                        {/* 1. Frontend */}
                        <div className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 hover:border-[#38bdf8]/40 transition-all duration-300 shadow-lg flex flex-col">
                            <div className="w-12 h-12 bg-slate-800 rounded-lg flex justify-center items-center text-[#38bdf8] mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Frontend</h3>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP'].map((tech, i) => (
                                    <span key={i} className="bg-[#0f172a] border border-slate-700 text-slate-300 px-3 py-1.5 rounded-md text-xs font-medium shadow-sm">{tech}</span>
                                ))}
                            </div>
                        </div>

                        {/* 2. Backend */}
                        <div className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 hover:border-[#38bdf8]/40 transition-all duration-300 shadow-lg flex flex-col">
                            <div className="w-12 h-12 bg-slate-800 rounded-lg flex justify-center items-center text-emerald-400 mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Backend</h3>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {['Django', 'Python', 'Django REST'].map((tech, i) => (
                                    <span key={i} className="bg-[#0f172a] border border-slate-700 text-slate-300 px-3 py-1.5 rounded-md text-xs font-medium shadow-sm">{tech}</span>
                                ))}
                            </div>
                        </div>

                        {/* 3. Deployment & Database (NEW CARD) */}
                        <div className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 hover:border-[#38bdf8]/40 transition-all duration-300 shadow-lg flex flex-col">
                            <div className="w-12 h-12 bg-slate-800 rounded-lg flex justify-center items-center text-orange-400 mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Deployment</h3>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {['Vercel (Frontend)', 'Render (Backend)', 'Neon (PostgreSQL)'].map((tech, i) => (
                                    <span key={i} className="bg-[#0f172a] border border-slate-700 text-slate-300 px-3 py-1.5 rounded-md text-xs font-medium shadow-sm">{tech}</span>
                                ))}
                            </div>
                        </div>

                        {/* 4. AI Integration */}
                        <div className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 hover:border-[#38bdf8]/40 transition-all duration-300 shadow-lg flex flex-col">
                            <div className="w-12 h-12 bg-slate-800 rounded-lg flex justify-center items-center text-purple-400 mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">AI Integration</h3>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {['Groq API', 'LLaMA 3', 'Prompt Eng.'].map((tech, i) => (
                                    <span key={i} className="bg-[#0f172a] border border-slate-700 text-slate-300 px-3 py-1.5 rounded-md text-xs font-medium shadow-sm">{tech}</span>
                                ))}
                            </div>
                        </div>

                    </div>
                </motion.div>
            </section>

            {/* 5. PROJECTS SECTION */}
            <section id="projects" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-slate-800/50 relative">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}>
                    <motion.div variants={fadeUpVariant} className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white flex items-center justify-center gap-3">
                            <ScrambleHeading tag="span" text="Featured" /> <span className="text-[#38bdf8]">Projects</span>
                        </h2>
                    </motion.div>
                    {projects.length > 0 && (
                        <div className="space-y-16">
                            {projects.map((project) => (
                                <motion.div key={project.id} variants={fadeUpVariant} className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                                    <div className="w-full lg:w-[55%] bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-slate-700/50 rounded-2xl p-4 sm:p-8 flex items-center justify-center min-h-[300px] lg:min-h-[400px]">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-contain rounded-lg shadow-2xl bg-[#0f172a]"
                                        />
                                        <div className="w-full h-full bg-[#0f172a] rounded-lg border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
                                            <div className="h-8 bg-slate-800 flex items-center px-4 gap-2">
                                                <div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-yellow-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div>
                                            </div>
                                            <div className="flex-1 p-6 flex flex-col justify-center text-center bg-slate-900">
                                                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                                <p className="text-slate-500 text-sm">Image / UI Preview goes here</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-full lg:w-[45%] flex flex-col justify-center">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="w-1.5 h-8 bg-red-500"></div>
                                            <ScrambleProjectTitle title={project.title} className="text-2xl md:text-3xl font-bold text-white" />
                                            {project.live_link && (
                                                <a
                                                    href={project.live_link}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="ml-auto inline-flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest text-white bg-slate-800 border border-slate-600 hover:bg-[#2563eb] hover:border-[#38bdf8] transition-all duration-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] hover:-translate-y-0.5 active:scale-95"
                                                >
                                                    Check out
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                    </svg>
                                                </a>
                                            )}
                                        </div>
                                        <p className="text-slate-300 mb-6 text-sm leading-relaxed whitespace-pre-wrap">{normalizeLineBreaks(project.description)}</p>
                                        {project.technologies && (
                                            <div className="flex flex-wrap gap-2 mt-auto">
                                                {project.technologies.split(',').map((tech, i) => (<span key={i} className="bg-black/50 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2"><span className="text-blue-400">-</span> {tech.trim()}</span>))}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </section>

            {/* 6. EXPERIENCE SECTION */}
            <section id="experience" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-slate-800/50 relative overflow-hidden">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}>
                    <motion.div variants={fadeUpVariant} className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                            <ScrambleHeading tag="span" text="Work" /> <span className="text-[#38bdf8]">Experience</span>
                        </h2>
                    </motion.div>
                    <ExperienceTimeline expData={expData} fadeUpVariant={fadeUpVariant} />
                </motion.div>
            </section>

            {/* 7. CERTIFICATIONS SECTION */}
            <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-slate-800/50 relative">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}>
                    <motion.div variants={fadeUpVariant} className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                            <ScrambleHeading tag="span" text="Professional" /> <span className="text-[#38bdf8]">Certificates</span>
                        </h2>
                    </motion.div>
                    {certifications && certifications.length > 0 && (
                        <motion.div variants={fadeUpVariant} className="border border-slate-800 rounded-2xl p-6 md:p-10">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {certifications.map((cert) => (
                                    <div key={cert.id} className="flex items-start gap-4 bg-[#1e293b]/40 border border-slate-800 rounded-xl p-6 hover:border-[#38bdf8]/50 hover:bg-[#1e293b]/70 transition-all duration-300 group">
                                        <div className="text-[#38bdf8] mt-1 shrink-0 group-hover:scale-110 transition-transform duration-300">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-bold text-base leading-snug group-hover:text-[#38bdf8] transition-colors duration-300">{cert.name}</h3>
                                            <p className="text-slate-400 text-sm mt-1">{cert.issuer}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </motion.div>
            </section>

            {/* 8. CONTACT SECTION */}
            <section id="contact" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-t border-slate-800/50 relative mb-20">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}>
                    <motion.div variants={fadeUpVariant} className="text-center mb-16">
                        <motion.div variants={fadeUpVariant} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 mb-6">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">Available for Work</span>
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                            <ScrambleHeading tag="span" text="Let's Work" /> <span className="text-[#38bdf8]">Together</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        <motion.div variants={staggerContainer} className="lg:col-span-5 space-y-4">
                            <motion.div variants={fadeUpVariant} className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 flex items-center gap-5 hover:border-[#38bdf8]/40 transition-all duration-300">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex justify-center items-center text-[#38bdf8]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <div>
                                    <h3 className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">Email</h3>
                                    <p className="text-slate-300 text-sm font-medium">{aboutData?.email || 'Loading...'}</p>
                                </div>
                            </motion.div>

                            <motion.div variants={fadeUpVariant} className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 flex items-center gap-5 hover:border-[#38bdf8]/40 transition-all duration-300">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex justify-center items-center text-[#38bdf8]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <div>
                                    <h3 className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">Phone</h3>
                                    <p className="text-slate-300 text-sm font-medium">{aboutData?.phone || 'Loading...'}</p>
                                </div>
                            </motion.div>

                            <motion.div variants={fadeUpVariant} className="bg-[#1e293b]/30 border border-slate-700/50 rounded-2xl p-6 flex items-center gap-5 hover:border-[#38bdf8]/40 transition-all duration-300">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex justify-center items-center text-[#38bdf8]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <div>
                                    <h3 className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-0.5">Location</h3>
                                    <p className="text-slate-300 text-sm font-medium">{aboutData?.location || 'Loading...'}</p>
                                </div>
                            </motion.div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} viewport={{ once: true }} className="lg:col-span-7 bg-[#1e293b]/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-xl">
                            <AnimatePresence mode="wait">
                                {contactStatus === 'success' ? (
                                    <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center text-center py-12">
                                        <h3 className="text-2xl font-bold text-white mb-3">Message Sent Successfully</h3>
                                        <p className="text-slate-400 text-sm mb-8 max-w-sm">Thank you for reaching out. I will respond within 24 hours.</p>
                                        <button onClick={() => setContactStatus('idle')} className="px-6 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm font-medium transition-colors">
                                            Send another message
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleContactSubmit} className="space-y-5">
                                        <div className="mb-2"><h3 className="text-xl font-bold text-white">Send Your Message</h3></div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="home-name" className="block text-xs font-mono text-slate-500 mb-1.5 uppercase tracking-widest">Name <span className="text-red-400">*</span></label>
                                                <input id="home-name" type="text" name="name" value={contactForm.name} onChange={handleContactChange} placeholder="Enter your name" className={inputClass} required />
                                            </div>
                                            <div>
                                                <label htmlFor="home-email" className="block text-xs font-mono text-slate-500 mb-1.5 uppercase tracking-widest">Email Address <span className="text-red-400">*</span></label>
                                                <input id="home-email" type="email" name="email" value={contactForm.email} onChange={handleContactChange} placeholder="your.email@gmail.com" className={inputClass} required />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="home-subject" className="block text-xs font-mono text-slate-500 mb-1.5 uppercase tracking-widest">Subject</label>
                                            <input id="home-subject" type="text" name="subject" value={contactForm.subject} onChange={handleContactChange} placeholder="Project collaboration..." className={inputClass} />
                                        </div>
                                        <div>
                                            <label htmlFor="home-message" className="block text-xs font-mono text-slate-500 mb-1.5 uppercase tracking-widest">Message <span className="text-red-400">*</span></label>
                                            <textarea id="home-message" name="message" value={contactForm.message} onChange={handleContactChange} placeholder="Write your message here..." rows={5} className={`${inputClass} resize-none`} required />
                                        </div>
                                        <AnimatePresence>
                                            {contactStatus === 'error' && (
                                                <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-400 text-sm bg-red-900/10 border border-red-800/30 rounded-xl px-4 py-3 font-mono">
                                                    {contactError}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                        <button type="submit" disabled={contactStatus === 'loading'} className="w-full flex items-center justify-center h-12 rounded-xl font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] text-sm">
                                            {contactStatus === 'loading' ? 'Sending...' : 'Send Message'}
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </motion.div>
            </section>
        </motion.div>
    );
};

export default Home;