import { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataProvider';

const Navbar = () => {
    const location = useLocation();
    const { data } = useData();
    const about = data?.about;
    const whatsappHref = about?.phone
        ? `https://wa.me/${about.phone.replace(/[^0-9]/g, '')}`
        : null;
    const [hoveredPath, setHoveredPath] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navContainerRef = useRef(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    // Dynamic WhatsApp Link generated from backend data
    const whatsappLink = data?.about?.phone
        ? `https://wa.me/${data.about.phone.replace(/[^0-9]/g, '')}`
        : "https://wa.me/918890004824";

    const handleMouseMove = (e) => {
        if (navContainerRef.current) {
            const rect = navContainerRef.current.getBoundingClientRect();
            setMousePos({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
            });
        }
    };

    // Strict 8-Page Structure
    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About Me', path: '/about' },
        { name: 'Skills', path: '/skills' },
        { name: 'Projects', path: '/projects' },
        { name: 'Experience', path: '/experience' },
        { name: 'Certifications', path: '/certification' },
        { name: 'Notes', path: '/notes' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-[110] transition-colors duration-300 bg-[#0b1120]/80 backdrop-blur-md border-b border-slate-800"
        >
            <div className="w-full max-w-full px-6 py-4 flex justify-between items-center">

                {/* Branding */}
                <Link to="/" className="text-xl lg:text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity duration-300 shrink-0" onClick={() => setIsMobileMenuOpen(false)}>
                    <span className="bg-gradient-to-r from-[#38bdf8] to-emerald-400 bg-clip-text text-transparent">
                        Rahul Kumar Jangid
                    </span>
                </Link>

                {/* Desktop Navigation Pill */}
                <div
                    ref={navContainerRef}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setHoveredPath(null)}
                    className="hidden lg:flex items-center gap-1 rounded-full p-1.5 border border-slate-700/50 bg-[#1e293b]/50 shadow-inner relative overflow-hidden"
                >
                    {/* Cursor Tracking Glow Effect */}
                    <div
                        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
                        style={{
                            opacity: hoveredPath ? 1 : 0,
                            background: `radial-gradient(60px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.3), transparent 100%)`
                        }}
                    />

                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                onMouseEnter={() => setHoveredPath(item.path)}
                                className={`relative z-10 block px-4 py-2 text-sm font-medium transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                            >
                                {/* Active State Background */}
                                {isActive && (
                                    <motion.div
                                        layoutId="navbar-active-indicator"
                                        className="absolute inset-0 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] rounded-full z-[-1] shadow-[0_0_15px_rgba(56,189,248,0.4)]"
                                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                    />
                                )}

                                {/* Fluid Hover Pill Background */}
                                {hoveredPath === item.path && !isActive && (
                                    <motion.div
                                        layoutId="navbar-hover-indicator"
                                        className="absolute inset-0 bg-slate-700/40 rounded-full z-[-2]"
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                    />
                                )}

                                {/* Link Text */}
                                <span className="relative z-10">{item.name}</span>
                            </Link>
                        );
                    })}
                </div>

                {/* Locked Global CTA (desktop) */}
                <div className="hidden md:block">
                    <a
                        href={whatsappHref || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all h-10 px-6 py-2 bg-gradient-to-r from-emerald-500 to-emerald-400 text-white hover:from-emerald-400 hover:to-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] hover:-translate-y-0.5"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654z" /></svg>
                        Hire Me
                    </a>
                </div>

                {/* Mobile Menu Toggle — only visible below lg */}
                <button
                    aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMobileMenuOpen}
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-slate-700 bg-[#1e293b]/60 text-slate-300 hover:text-white hover:border-[#38bdf8]/50 transition-colors shrink-0"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isMobileMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Nav Panel */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="lg:hidden overflow-hidden border-t border-slate-800 bg-[#0b1120]/95 backdrop-blur-md"
                    >
                        <div className="px-6 py-4 flex flex-col gap-1">
                            {navItems.map((item) => {
                                const isActive = location.pathname === item.path;
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-[#2563eb] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                                    >
                                        {item.name}
                                    </Link>
                                );
                            })}
                            <a
                                href={whatsappHref || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="mt-2 inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium h-11 px-6 bg-gradient-to-r from-emerald-500 to-emerald-400 text-white"
                            >
                                Hire Me
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;