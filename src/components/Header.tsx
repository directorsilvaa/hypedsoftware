import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { label: 'INÍCIO', href: '#hero', num: '01' },
    { label: 'SOBRE', href: '#about', num: '02' },
    { label: 'SERVIÇOS', href: '#services', num: '03' },
    { label: 'TECH', href: '#technologies', num: '04' },
    { label: 'CONTATO', href: '#contact', num: '05' },
  ];

  return (
    <>
      <motion.header
        className="header"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="header-container">
          <a href="#hero" className="logo hoverable">
            <span className="logo-text">HYPED</span>
            <span className="logo-dot" />
          </a>

          <div className="header-center mono">
            <span className="header-location">SÃO PAULO, BR</span>
            <span className="header-divider">/</span>
            <span className="header-time">{time}</span>
          </div>

          <button 
            className={`menu-btn hoverable ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="menu-btn-line" />
            <span className="menu-btn-line" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="fullscreen-nav"
            initial={{ clipPath: 'circle(0% at calc(100% - 60px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 60px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 60px) 40px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="nav-content">
              <div className="nav-links">
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="nav-link hoverable"
                    onClick={() => setMenuOpen(false)}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 80, opacity: 0 }}
                    transition={{ 
                      delay: 0.1 + i * 0.1, 
                      duration: 0.6, 
                      ease: [0.16, 1, 0.3, 1] 
                    }}
                  >
                    <span className="nav-num mono">{item.num}</span>
                    <span className="nav-label">{item.label}</span>
                  </motion.a>
                ))}
              </div>

              <motion.div 
                className="nav-footer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="nav-footer-col">
                  <span className="nav-footer-label mono">EMAIL</span>
                  <a href="mailto:contato@hyped.software" className="hoverable">contato@hyped.software</a>
                </div>
                <div className="nav-footer-col">
                  <span className="nav-footer-label mono">SOCIAL</span>
                  <div className="nav-socials">
                    <a href="#" className="hoverable">LI</a>
                    <a href="#" className="hoverable">GH</a>
                    <a href="#" className="hoverable">TW</a>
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

export default Header;
