import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlitchText from './GlitchText';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hero-title-line', {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 0.5,
      });

      gsap.to('.hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 1.2,
      });

      gsap.to('.hero-cta', {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 1.4,
      });

      gsap.to('.hero-scroll', {
        opacity: 1,
        duration: 1,
        delay: 1.6,
      });

      // Parallax on scroll
      gsap.to('.hero-title', {
        yPercent: 50,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Parallax for gradients
      gsap.to('.hero-gradient-1', {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.hero-gradient-2', {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const typingTexts = ['DIGITAL', 'INOVADOR', 'ESCALÁVEL', 'INTELIGENTE'];

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero-bg">
        <div className="hero-gradient hero-gradient-1" />
        <div className="hero-gradient hero-gradient-2" />
        <div className="hero-gradient hero-gradient-3" />
        <div className="hero-grid" />
      </div>

      <div className="hero-content">
        <motion.div 
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <span className="badge-dot" />
          <span>INOVAÇÃO TECNOLÓGICA 2025</span>
        </motion.div>

        <h1 className="hero-title" ref={titleRef}>
          <span className="hero-title-wrapper">
            <span className="hero-title-line">CONSTRUINDO</span>
          </span>
          <span className="hero-title-wrapper">
            <span className="hero-title-line hero-title-outline">O FUTURO</span>
          </span>
          <span className="hero-title-wrapper">
            <span className="hero-title-line">
              <GlitchText texts={typingTexts} />
            </span>
          </span>
        </h1>

        <p className="hero-subtitle">
          Somos a HYPED Software. Transformamos visões em realidade digital.
          <br />
          Assim como a SpaceX conquistou o espaço, nós conquistamos o impossível.
        </p>

        <div className="hero-cta">
          <a href="#services" className="btn-primary" data-cursor="VER MAIS">
            <span>EXPLORAR SERVIÇOS</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
          <a href="#contact" className="btn-outline" data-cursor="CONTATO">
            <span>FALE CONOSCO</span>
          </a>
        </div>
      </div>

      <div className="hero-stats">
        <div className="hero-stat">
          <span className="stat-number">500<span className="stat-plus">+</span></span>
          <span className="stat-label">PROJETOS ENTREGUES</span>
        </div>
        <div className="hero-stat">
          <span className="stat-number">99<span className="stat-percent">%</span></span>
          <span className="stat-label">SATISFAÇÃO</span>
        </div>
        <div className="hero-stat">
          <span className="stat-number">24<span className="stat-slash">/</span>7</span>
          <span className="stat-label">SUPORTE DEDICADO</span>
        </div>
      </div>

      <div className="hero-marquee">
        <div className="marquee-track">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="marquee-text">
              INOVAÇÃO • TECNOLOGIA • FUTURO • EXCELÊNCIA • PERFORMANCE •
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
