import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax text
      gsap.to('.about-big-text', {
        xPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Reveal animations
      gsap.from('.about-title span', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.about-header',
          start: 'top 80%',
        },
      });

      // Staggered text reveal with split effect
      gsap.from('.about-text', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 75%',
        },
      });

      // Value items with scale and rotation
      gsap.from('.value-item', {
        y: 80,
        opacity: 0,
        scale: 0.9,
        rotateX: 15,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-values',
          start: 'top 80%',
        },
      });

      // Signature line animation
      gsap.from('.signature-line', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-signature',
          start: 'top 85%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const values = [
    { title: 'INOVAÇÃO', description: 'Buscamos constantemente novas formas de resolver problemas.' },
    { title: 'EXCELÊNCIA', description: 'Cada linha de código é escrita com perfeição em mente.' },
    { title: 'PARCERIA', description: 'Seu sucesso é o nosso sucesso. Crescemos juntos.' },
  ];

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="about-big-text">
        <span>INOVAÇÃO</span>
        <span>•</span>
        <span>TECNOLOGIA</span>
        <span>•</span>
        <span>FUTURO</span>
        <span>•</span>
      </div>

      <div className="container">
        <div className="about-header">
          <span className="about-label">[ 03 — SOBRE NÓS ]</span>
          <h2 className="about-title">
            <span>NÃO SEGUIMOS</span>
            <span>TENDÊNCIAS.</span>
            <span className="gradient-text">CRIAMOS ELAS.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-content">
            <p className="about-text">
              A HYPED Software nasceu com uma missão clara: revolucionar o mercado 
              de tecnologia brasileiro. Assim como a SpaceX redefiniu a exploração 
              espacial, estamos redefinindo o que é possível no mundo digital.
            </p>
            <p className="about-text">
              Nossa equipe é formada por visionários, engenheiros e designers que 
              compartilham uma obsessão: criar tecnologia que importa. Cada projeto 
              é uma oportunidade de superar limites e entregar o extraordinário.
            </p>
            <p className="about-text">
              Acreditamos que a tecnologia deve ser uma força transformadora. Por isso, 
              investimos constantemente em pesquisa, desenvolvimento e nas melhores 
              práticas do mercado global.
            </p>

            <div className="about-signature">
              <div className="signature-line" />
              <span>FUNDADA EM 2025 — BRASÍLIA/DF, BRASIL</span>
            </div>
          </div>

          <div className="about-values">
            {values.map((value, index) => (
              <div key={value.title} className="value-item">
                <span className="value-num">0{index + 1}</span>
                <h4 className="value-title">{value.title}</h4>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about-visual">
        <div className="visual-sphere">
          <div className="sphere-ring" />
          <div className="sphere-ring" />
          <div className="sphere-ring" />
          <div className="sphere-core" />
        </div>
      </div>
    </section>
  );
};

export default About;
