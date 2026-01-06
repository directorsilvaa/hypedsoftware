import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Showcase.css';

gsap.registerPlugin(ScrollTrigger);

const Showcase = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let isDown = false;
    let startX: number;
    let scrollLeftStart: number;
    let hasMoved = false;

    const handleMouseDown = (e: MouseEvent) => {
      isDown = true;
      hasMoved = false;
      track.classList.add('dragging');
      startX = e.pageX - track.offsetLeft;
      scrollLeftStart = track.scrollLeft;
    };

    const handleMouseLeave = () => {
      isDown = false;
      track.classList.remove('dragging');
    };

    const handleMouseUp = () => {
      isDown = false;
      track.classList.remove('dragging');
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      if (Math.abs(walk) > 5) {
        hasMoved = true;
      }
      track.scrollLeft = scrollLeftStart - walk;
    };

    const handleClick = (e: MouseEvent) => {
      if (hasMoved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      track.scrollLeft += e.deltaY * 2;
    };

    // Touch events
    let touchStartX: number;
    let touchScrollLeft: number;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].pageX - track.offsetLeft;
      touchScrollLeft = track.scrollLeft;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const x = e.touches[0].pageX - track.offsetLeft;
      const walk = (x - touchStartX) * 1.5;
      track.scrollLeft = touchScrollLeft - walk;
    };

    track.addEventListener('mousedown', handleMouseDown);
    track.addEventListener('mouseleave', handleMouseLeave);
    track.addEventListener('mouseup', handleMouseUp);
    track.addEventListener('mousemove', handleMouseMove);
    track.addEventListener('click', handleClick, true);
    track.addEventListener('wheel', handleWheel, { passive: false });
    track.addEventListener('touchstart', handleTouchStart, { passive: true });
    track.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      track.removeEventListener('mousedown', handleMouseDown);
      track.removeEventListener('mouseleave', handleMouseLeave);
      track.removeEventListener('mouseup', handleMouseUp);
      track.removeEventListener('mousemove', handleMouseMove);
      track.removeEventListener('click', handleClick, true);
      track.removeEventListener('wheel', handleWheel);
      track.removeEventListener('touchstart', handleTouchStart);
      track.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.showcase-title span', {
        y: 120,
        opacity: 0,
        rotateX: 45,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.showcase-header',
          start: 'top 85%',
        },
      });

      gsap.from('.showcase-label', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.showcase-header',
          start: 'top 85%',
        },
      });

      const cards = gsap.utils.toArray('.showcase-card');
      cards.forEach((card, i) => {
        gsap.from(card as Element, {
          opacity: 0,
          y: 100,
          scale: 0.8,
          rotateY: 15,
          duration: 1,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.showcase-track',
            start: 'top 80%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      num: '01',
      title: 'AWDZ JUDICIAL',
      category: 'JURÍDICO',
      description: 'Sistema completo para gestão judicial com interface moderna e funcionalidades avançadas.',
      color: '#00f5ff',
      link: 'https://www.awdzjudicial.com.br/',
    },
    {
      num: '02',
      title: 'AUTOESCOLA AVENIDA',
      category: 'EDUCAÇÃO',
      description: 'Landing page profissional para centro de formação de condutores.',
      color: '#ff00ff',
      link: 'https://lp.cfcavenidafsa.com.br/',
    },
    {
      num: '03',
      title: 'PORTAL DA FILOSOFIA',
      category: 'EDUCAÇÃO',
      description: 'Plataforma educacional dedicada ao ensino e divulgação da filosofia.',
      color: '#f0ff00',
      link: 'https://www.portaldafilosofia.com.br',
    },
    {
      num: '04',
      title: 'VITASCIENCE',
      category: 'SAÚDE',
      description: 'Portal de saúde e ciência com conteúdo especializado.',
      color: '#00f5ff',
      link: 'https://vitascience.com',
    },
    {
      num: '05',
      title: 'LOCADORA SÃO GABRIEL',
      category: 'LOCAÇÃO',
      description: 'Sistema de locação de veículos com gestão completa de frota.',
      color: '#ff00ff',
      link: 'https://locadorasaogabriel.com/',
    },
    {
      num: '06',
      title: 'CLICK HYPE',
      category: 'MARKETING',
      description: 'Plataforma de marketing digital e gestão de campanhas.',
      color: '#f0ff00',
      link: 'https://clickhype.com.br/',
    },
    {
      num: '07',
      title: 'DRA SHIRLEY',
      category: 'SAÚDE',
      description: 'Site profissional para consultório médico com agendamento online.',
      color: '#00f5ff',
      link: 'https://drashirley.com.br/',
    },
    {
      num: '08',
      title: '100% FUMÊ',
      category: 'E-COMMERCE',
      description: 'Loja virtual de perfumes importados com experiência premium.',
      color: '#ff00ff',
      link: 'https://100porcentofume.com.br/',
    },
    {
      num: '09',
      title: 'DR EXPRESS',
      category: 'PORTFÓLIO',
      description: 'Site profissional com portfólio e apresentação de serviços.',
      color: '#f0ff00',
      link: 'https://moacirrocha.com.br/',
    },
    {
      num: '10',
      title: 'PAULO LACERDA WEB',
      category: 'TECNOLOGIA',
      description: 'Portal de desenvolvimento web e soluções digitais.',
      color: '#00f5ff',
      link: 'https://paulolacerdaweb.com.br/',
    },
    {
      num: '11',
      title: 'OURO MINAS JOIAS',
      category: 'E-COMMERCE',
      description: 'Loja virtual de joias com catálogo elegante e checkout seguro.',
      color: '#ff00ff',
      link: 'https://ourominasjoias.com.br',
    },
  ];

  return (
    <section id="showcase" className="showcase" ref={sectionRef}>
      <div className="showcase-header">
        <span className="showcase-label">[ 01 — SHOWCASE ]</span>
        <h2 className="showcase-title">
          <span>PROJETOS</span>
          <span className="gradient-text">EXTRAORDINÁRIOS</span>
        </h2>
      </div>

      <div className="showcase-track" ref={trackRef}>
        {projects.map((project) => (
          <a 
            key={project.num} 
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="showcase-card"
            style={{ '--accent': project.color } as React.CSSProperties}
            onClick={(e) => {
              const track = trackRef.current;
              if (track?.classList.contains('dragging')) {
                e.preventDefault();
              }
            }}
          >
            <div className="card-bg" />
            <div className="card-content">
              <span className="card-num">{project.num}</span>
              <div className="card-info">
                <span className="card-category">{project.category}</span>
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.description}</p>
              </div>
              <span className="card-link" data-cursor="VER PROJETO">
                <span>VER SITE</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </span>
            </div>
            <div className="card-glow" />
          </a>
        ))}
      </div>

      <div className="showcase-progress">
        <div className="progress-track">
          <div className="progress-fill" />
        </div>
        <span className="progress-text">ARRASTE PARA EXPLORAR</span>
      </div>
    </section>
  );
};

export default Showcase;
