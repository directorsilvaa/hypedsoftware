import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-title span', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.contact-header',
          start: 'top 80%',
        },
      });

      gsap.from('.form-group', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-form',
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Mensagem enviada! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="contact-bg">
        <div className="contact-gradient-1" />
        <div className="contact-gradient-2" />
        <div className="contact-grid" />
      </div>

      <div className="container">
        <div className="contact-header">
          <span className="contact-label">[ 04 — CONTATO ]</span>
          <h2 className="contact-title">
            <span>VAMOS CRIAR</span>
            <span>ALGO</span>
            <span className="gradient-text">INCRÍVEL?</span>
          </h2>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <p className="contact-description">
              Estamos prontos para transformar suas ideias em realidade. 
              Entre em contato e descubra como podemos impulsionar seu negócio.
            </p>

            <div className="contact-details">
              <div className="detail-item">
                <span className="detail-label">EMAIL</span>
                <a href="mailto:contato@hyped.software" className="detail-value" data-cursor="EMAIL">
                  contato@hyped.software
                </a>
              </div>
              <div className="detail-item">
                <span className="detail-label">TELEFONE</span>
                <a href="tel:+5575998045638" className="detail-value" data-cursor="LIGAR">
                  (75) 99804-5638
                </a>
              </div>
              <div className="detail-item">
                <span className="detail-label">LOCALIZAÇÃO</span>
                <span className="detail-value">Brasília/DF, Casa Norte nº 30</span>
              </div>
            </div>

            <div className="contact-socials">
              <span className="socials-label">SIGA-NOS</span>
              <div className="socials-list">
                <a href="#" className="social-link" data-cursor="LINKEDIN">
                  <span>LINKEDIN</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
                <a href="#" className="social-link" data-cursor="GITHUB">
                  <span>GITHUB</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
                <a href="#" className="social-link" data-cursor="INSTAGRAM">
                  <span>INSTAGRAM</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">NOME</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  required
                />
                <span className="input-line" />
              </div>
              <div className="form-group">
                <label htmlFor="email">EMAIL</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  required
                />
                <span className="input-line" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="company">EMPRESA</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Nome da sua empresa"
              />
              <span className="input-line" />
            </div>

            <div className="form-group">
              <label htmlFor="message">MENSAGEM</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Como podemos ajudar?"
                rows={5}
                required
              />
              <span className="input-line" />
            </div>

            <button type="submit" className="btn-primary submit-btn" data-cursor="ENVIAR">
              <span>ENVIAR MENSAGEM</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
