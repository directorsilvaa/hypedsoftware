import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer-logo-text span', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.05,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer-top">
        <div className="container">
          <div className="footer-cta">
            <h3 className="footer-cta-title">
              PRONTO PARA
              <br />
              <span className="gradient-text">DECOLAR?</span>
            </h3>
            <a href="#contact" className="btn-primary" data-cursor="CONTATO">
              <span>INICIAR PROJETO</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-main">
        <div className="container">
          <div className="footer-logo">
            <div className="footer-logo-text">
              {'HYPED'.split('').map((letter, i) => (
                <span key={i}>{letter}</span>
              ))}
            </div>
            <span className="footer-logo-tagline">SOFTWARE</span>
          </div>

          <div className="footer-grid">
            <div className="footer-col">
              <h4 className="footer-col-title">NAVEGAÇÃO</h4>
              <nav className="footer-nav">
                <a href="#hero" data-cursor="IR">Início</a>
                <a href="#showcase" data-cursor="IR">Showcase</a>
                <a href="#services" data-cursor="IR">Serviços</a>
                <a href="#about" data-cursor="IR">Sobre</a>
                <a href="#contact" data-cursor="IR">Contato</a>
              </nav>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">SERVIÇOS</h4>
              <nav className="footer-nav">
                <a href="#services" data-cursor="VER">Desenvolvimento Web</a>
                <a href="#services" data-cursor="VER">Apps Mobile</a>
                <a href="#services" data-cursor="VER">Cloud & DevOps</a>
                <a href="#services" data-cursor="VER">Inteligência Artificial</a>
                <a href="#services" data-cursor="VER">Cibersegurança</a>
              </nav>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">CONTATO</h4>
              <div className="footer-contact">
                <a href="mailto:contato@hyped.software" data-cursor="EMAIL">contato@hyped.software</a>
                <a href="tel:+5575998045638" data-cursor="LIGAR">(75) 99804-5638</a>
                <span>Brasília/DF, Brasil</span>
              </div>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">SOCIAL</h4>
              <div className="footer-socials">
                <a href="#" data-cursor="LINKEDIN">LinkedIn</a>
                <a href="#" data-cursor="GITHUB">GitHub</a>
                <a href="#" data-cursor="INSTAGRAM">Instagram</a>
                <a href="#" data-cursor="TWITTER">Twitter</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} HYPED Software. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>

      <div className="footer-gradient" />
    </footer>
  );
};

export default Footer;
