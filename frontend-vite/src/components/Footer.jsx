import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataProvider';

// Local stable assets
import githubIcon from '../assets/social/github.png';
import linkedinIcon from '../assets/social/linkedin.png';
import facebookIcon from '../assets/social/facebook.png';
import instagramIcon from '../assets/social/instagram.png';
import youtubeIcon from '../assets/social/youtube.png';
import whatsappIcon from '../assets/social/whatsapp.png';
import gmailIcon from '../assets/social/gmail.png';
import xIcon from '../assets/social/x.png';

const Footer = () => {
    const { data } = useData();
    const about = Array.isArray(data?.about) ? data?.about[0] : data?.about;
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { name: 'GitHub', href: about?.github_url, icon: about?.github_icon || githubIcon },
        { name: 'LinkedIn', href: about?.linkedin_url, icon: about?.linkedin_icon || linkedinIcon },
        { name: 'Facebook', href: about?.facebook_url, icon: about?.facebook_icon || facebookIcon },
        { name: 'Instagram', href: about?.instagram_url, icon: about?.instagram_icon || instagramIcon },
        { name: 'YouTube', href: about?.youtube_url, icon: about?.youtube_icon || youtubeIcon },
        { name: 'WhatsApp', href: about?.phone ? `https://wa.me/${String(about.phone).replace(/[^0-9]/g, '')}` : null, icon: about?.whatsapp_icon || whatsappIcon },
        { name: 'Gmail', href: about?.email ? `mailto:${about.email}` : null, icon: about?.gmail_icon || gmailIcon },
        { name: 'X', href: about?.x_url, icon: about?.x_icon || xIcon },
    ].filter(link => link.href);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <footer className="w-full bg-[#0b1120] border-t border-slate-800/80 pt-16 pb-8 px-6 mt-auto relative z-50">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="max-w-6xl mx-auto text-center"
            >
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-10 max-w-2xl mx-auto">
                    {socialLinks.map((link) => (
                        <motion.a
                            key={link.name}
                            variants={itemVariants}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit my ${link.name} profile`}
                            title={link.name}
                            className="flex items-center justify-center w-12 h-12 bg-[#1e293b] rounded-full border border-slate-700 hover:border-[#38bdf8]/50 hover:bg-slate-800 hover:scale-110 hover:-translate-y-1 transition-all duration-300 group shadow-lg overflow-hidden"
                        >
                            <img
                                src={link.icon}
                                alt={link.name}
                                className="w-6 h-6 object-contain"
                                loading="lazy"
                            />
                        </motion.a>
                    ))}
                </div>

                <motion.div
                    variants={itemVariants}
                    className="pt-8 border-t border-slate-800/80 text-sm text-slate-500 font-medium tracking-wide"
                >
                    <p>&copy; {currentYear} Rahul Kumar Jangid. All Rights Reserved.</p>
                </motion.div>
            </motion.div>
        </footer>
    );
};

export default Footer;