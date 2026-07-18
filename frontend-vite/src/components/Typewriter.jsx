import React, { useState, useEffect } from 'react';

const Typewriter = ({ words, typingSpeed = 100, deletingSpeed = 50, pauseTime = 1500 }) => {
    const [text, setText] = useState('');
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                // Typing logic
                setText(currentWord.substring(0, text.length + 1));

                // Pause when word is complete
                if (text === currentWord) {
                    setTimeout(() => setIsDeleting(true), pauseTime);
                }
            } else {
                // Deleting logic
                setText(currentWord.substring(0, text.length - 1));

                // Move to next word when fully deleted
                if (text === '') {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % words.length);
                }
            }
        }, isDeleting ? deletingSpeed : typingSpeed);

        return () => clearTimeout(timeout);
    }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

    return (
        <span className="inline-flex items-center">
            {text}
            {/* Blinking Terminal Cursor */}
            <span className="animate-pulse ml-1 font-light text-slate-400">|</span>
        </span>
    );
};

export default Typewriter;