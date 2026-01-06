import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navigation.css';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { label: 'INÍCIO', href: '#hero', num: '01' },
    { label: 'SHOWCASE', href: '#showcase', num: '02' },
    { label: 'SERVIÇOS', href: '#services', num: '03' },
    { label: 'SOBRE', href: '#about', num: '04' },
    { label: 'CONTATO', href: '#contact', num: '05' },
  ];

  return (
    <>
      <header className="nav-header">
        <a href="#hero" className="nav-logo" data-cursor="HOME">
          <span className="logo-text">HYPED</span>
          <span className="logo-dot" />
        </a>

        <div className="nav-center">
          <span className="nav-location">SÃO PAULO — BR</span>
          <span className="nav-time">{time}</span>
        </div>

        <button 
          className={`nav-toggle ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          data-cursor="MENU"
          aria-label="Toggle menu"
        >
          <span className="toggle-line" />
          <span className="toggle-line" />
          <span className="toggle-line" />
        </button>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="nav-fullscreen"
            initial={{ clipPath: 'circle(0% at calc(100% - 80px) 50px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 80px) 50px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 80px) 50px)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="nav-bg-pattern" />
            
            <div className="nav-content">
              <div className="nav-menu">
                {menuItems.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="nav-item"
                    onClick={() => setIsOpen(false)}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                    data-cursor="EXPLORAR"
                  >
                    <span className="nav-item-num">{item.num}</span>
                    <span className="nav-item-label">{item.label}</span>
                    <span className="nav-item-line" />
                  </motion.a>
                ))}
              </div>

              <motion.div 
                className="nav-footer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="nav-footer-col">
                  <span className="footer-label">EMAIL</span>
                  <a href="mailto:contato@hyped.software" data-cursor="EMAIL">contato@hyped.software</a>
                </div>
                <div className="nav-footer-col">
                  <span className="footer-label">TELEFONE</span>
                  <a href="tel:+5575998045638" data-cursor="LIGAR">(75) 99804-5638</a>
                </div>
                <div className="nav-footer-col">
                  <span className="footer-label">SOCIAL</span>
                  <div className="nav-socials">
                    <a href="#" data-cursor="LINKEDIN">LI</a>
                    <a href="#" data-cursor="GITHUB">GH</a>
                    <a href="#" data-cursor="INSTAGRAM">IG</a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
