import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState('');
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    const text = textRef.current;

    if (!cursor || !follower || !text) return;

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX - 6,
        y: e.clientY - 6,
        duration: 0.1,
        ease: 'power2.out',
      });

      gsap.to(follower, {
        x: e.clientX - 20,
        y: e.clientY - 20,
        duration: 0.3,
        ease: 'power2.out',
      });

      gsap.to(text, {
        x: e.clientX + 30,
        y: e.clientY - 10,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const onMouseEnterInteractive = (e: Event) => {
      const target = e.target as HTMLElement;
      setIsHovering(true);
      
      const cursorLabel = target.getAttribute('data-cursor');
      if (cursorLabel) {
        setCursorText(cursorLabel);
      }
    };

    const onMouseLeaveInteractive = () => {
      setIsHovering(false);
      setCursorText('');
    };

    window.addEventListener('mousemove', onMouseMove);

    const interactiveElements = document.querySelectorAll('a, button, [data-cursor]');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnterInteractive);
      el.addEventListener('mouseleave', onMouseLeaveInteractive);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <div className="cursor-wrapper">
      <div ref={cursorRef} className="cursor-main" />
      <div ref={followerRef} className={`cursor-follower ${isHovering ? 'hovering' : ''}`} />
      <div ref={textRef} className={`cursor-text ${cursorText ? 'visible' : ''}`}>
        {cursorText}
      </div>
    </div>
  );
};

export default CustomCursor;
