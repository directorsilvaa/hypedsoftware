import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CodeSimulator from './CodeSimulator';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation with rotation
      gsap.from('.services-title span', {
        y: 120,
        opacity: 0,
        rotateX: 45,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.services-header',
          start: 'top 85%',
        },
      });

      // Label slide in
      gsap.from('.services-label', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-header',
          start: 'top 85%',
        },
      });

      // Service items with stagger and scale
      gsap.from('.service-item', {
        x: -80,
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-list',
          start: 'top 80%',
        },
      });

      // Code simulator animation
      gsap.from('.code-simulator', {
        scale: 0.9,
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-visual',
          start: 'top 80%',
        },
      });

      // Gradient parallax
      gsap.to('.services-gradient', {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      num: '01',
      title: 'DESENVOLVIMENTO WEB',
      description: 'Criamos experiências web imersivas e de alta performance que definem novos padrões de excelência digital.',
      features: ['React & Next.js', 'Node.js & APIs', 'UI/UX Premium', 'Performance Otimizada'],
      icon: '◈',
    },
    {
      num: '02',
      title: 'APLICATIVOS MOBILE',
      description: 'Apps nativos e híbridos que proporcionam experiências fluidas e engajamento excepcional.',
      features: ['iOS & Android', 'React Native', 'Flutter', 'App Store Optimization'],
      icon: '◇',
    },
    {
      num: '03',
      title: 'CLOUD & DEVOPS',
      description: 'Infraestrutura escalável e práticas DevOps que garantem disponibilidade e performance.',
      features: ['AWS & Azure', 'Kubernetes', 'CI/CD Pipelines', 'Monitoramento 24/7'],
      icon: '○',
    },
    {
      num: '04',
      title: 'INTELIGÊNCIA ARTIFICIAL',
      description: 'Soluções de IA que transformam dados em vantagem competitiva e automação inteligente.',
      features: ['Machine Learning', 'NLP & Chatbots', 'Computer Vision', 'LLMs & GPT'],
      icon: '◎',
    },
    {
      num: '05',
      title: 'CIBERSEGURANÇA',
      description: 'Proteção avançada para seus ativos digitais com as mais modernas técnicas de segurança.',
      features: ['Pentest', 'SOC 24/7', 'Zero Trust', 'Compliance'],
      icon: '◆',
    },
  ];

  return (
    <section id="services" className="services" ref={sectionRef}>
      <div className="services-bg">
        <div className="services-gradient" />
      </div>

      <div className="container">
        <div className="services-header">
          <span className="services-label">[ 02 — SERVIÇOS ]</span>
          <h2 className="services-title">
            <span>O QUE</span>
            <span className="gradient-text">FAZEMOS</span>
          </h2>
        </div>

        <div className="services-content">
          <div className="services-list">
            {services.map((service, index) => (
              <div
                key={service.num}
                className={`service-item ${activeService === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveService(index)}
                data-cursor="EXPLORAR"
              >
                <div className="service-header">
                  <span className="service-num">{service.num}</span>
                  <span className="service-icon">{service.icon}</span>
                  <h3 className="service-title">{service.title}</h3>
                </div>
                <div className="service-expand">
                  <p className="service-description">{service.description}</p>
                  <div className="service-features">
                    {service.features.map((feature) => (
                      <span key={feature} className="feature-tag">{feature}</span>
                    ))}
                  </div>
                </div>
                <div className="service-line" />
              </div>
            ))}
          </div>

          <div className="services-visual">
            <CodeSimulator />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
