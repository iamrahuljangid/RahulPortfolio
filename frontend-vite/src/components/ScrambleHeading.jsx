import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

const ScrambleHeading = ({ text, className, tag: Tag = 'span' }) => {
    const [displayText, setDisplayText] = useState('');
    const textRef = useRef(null);
    const isInView = useInView(textRef, { once: true, margin: "-10% 0px" });
    const safeText = text ? String(text) : '';

    useEffect(() => {
        if (!isInView || !safeText) return;

        let iteration = 0;
        const chars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%@*&^";

        const interval = setInterval(() => {
            setDisplayText(safeText.split('').map((letter, index) => {
                if (index < iteration) return safeText[index];
                return chars[Math.floor(Math.random() * chars.length)];
            }).join(''));

            if (iteration >= safeText.length) {
                clearInterval(interval);
            }
            iteration += 1 / 3;
        }, 30);

        return () => clearInterval(interval);
    }, [safeText, isInView]);

    return (
        <Tag ref={textRef} className={`font-mono ${className}`}>
            {/* Safe replacement fallback */}
            {displayText || safeText.replace(/./g, '_')}
        </Tag>
    );
};

export default ScrambleHeading;