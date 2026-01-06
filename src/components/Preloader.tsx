import { motion } from 'framer-motion';
import './Preloader.css';

interface PreloaderProps {
  progress: number;
}

const Preloader = ({ progress }: PreloaderProps) => {
  const clampedProgress = Math.min(100, Math.floor(progress));

  return (
    <motion.div
      className="preloader"
      exit={{ 
        clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
      }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader-bg">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="preloader-line"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: i * 0.05, duration: 0.8 }}
            style={{ left: `${i * 5}%` }}
          />
        ))}
      </div>

      <div className="preloader-content">
        <motion.div 
          className="preloader-logo"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <svg viewBox="0 0 200 60" className="logo-svg">
            <defs>
              <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00f5ff">
                  <animate attributeName="stop-color" values="#00f5ff;#ff00ff;#f0ff00;#00f5ff" dur="3s" repeatCount="indefinite"/>
                </stop>
                <stop offset="50%" stopColor="#ff00ff">
                  <animate attributeName="stop-color" values="#ff00ff;#f0ff00;#00f5ff;#ff00ff" dur="3s" repeatCount="indefinite"/>
                </stop>
                <stop offset="100%" stopColor="#f0ff00">
                  <animate attributeName="stop-color" values="#f0ff00;#00f5ff;#ff00ff;#f0ff00" dur="3s" repeatCount="indefinite"/>
                </stop>
              </linearGradient>
            </defs>
            <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" 
                  fill="url(#preloaderGrad)" fontSize="48" fontWeight="900" letterSpacing="-2">
              HYPED
            </text>
          </svg>
          <span className="preloader-tagline">SOFTWARE</span>
        </motion.div>

        <div className="preloader-progress">
          <div className="progress-bar">
            <motion.div 
              className="progress-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: clampedProgress / 100 }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="progress-info">
            <span className="progress-text">CARREGANDO O FUTURO</span>
            <span className="progress-number">{clampedProgress}%</span>
          </div>
        </div>

        <motion.div 
          className="preloader-status"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="status-dot" />
          <span>INICIALIZANDO SISTEMAS</span>
        </motion.div>
      </div>

      <div className="preloader-corners">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
      </div>

      <div className="preloader-grid" />
    </motion.div>
  );
};

export default Preloader;
