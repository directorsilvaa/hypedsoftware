import { useState, useEffect } from 'react';
import './GlitchText.css';

interface GlitchTextProps {
  texts: string[];
  className?: string;
}

const GlitchText = ({ texts, className = '' }: GlitchTextProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const currentText = texts[currentIndex];
    const typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && displayText === currentText) {
      // Pause before deleting
      setTimeout(() => {
        setIsGlitching(true);
        setTimeout(() => {
          setIsGlitching(false);
          setIsDeleting(true);
        }, 200);
      }, 2000);
      return;
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting
          ? prev.slice(0, -1)
          : currentText.slice(0, prev.length + 1)
      );
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, texts]);

  return (
    <span className={`glitch-text ${className} ${isGlitching ? 'glitching' : ''}`}>
      <span className="glitch-text-main" data-text={displayText}>
        {displayText}
      </span>
      <span className="glitch-cursor">|</span>
    </span>
  );
};

export default GlitchText;
