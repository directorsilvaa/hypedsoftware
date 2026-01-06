import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './Technologies.css';

const Technologies = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const techCategories = [
    {
      title: 'Frontend',
      techs: ['React', 'Vue.js', 'Angular', 'Next.js', 'TypeScript', 'Tailwind'],
    },
    {
      title: 'Backend',
      techs: ['Node.js', 'Python', 'Java', 'Go', '.NET', 'Rust'],
    },
    {
      title: 'Cloud',
      techs: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
    },
    {
      title: 'Data & AI',
      techs: ['TensorFlow', 'PyTorch', 'Spark', 'Kafka', 'MongoDB', 'PostgreSQL'],
    },
  ];

  return (
    <section id="technologies" className="section technologies" ref={ref}>
      <div className="tech-glow glow-orb glow-purple" />
      
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            <span className="gradient-text">Tecnologias</span> que Dominamos
          </h2>
          <p className="section-subtitle">
            Utilizamos as ferramentas mais modernas e eficientes do mercado 
            para entregar soluções de excelência.
          </p>
        </motion.div>

        <div className="tech-showcase">
          {techCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              className="tech-category"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + catIndex * 0.1 }}
            >
              <h3 className="tech-category-title">{category.title}</h3>
              <div className="tech-list">
                {category.techs.map((tech, techIndex) => (
                  <motion.div
                    key={tech}
                    className="tech-item"
                    whileHover={{ scale: 1.05, y: -5 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ 
                      duration: 0.3, 
                      delay: 0.2 + catIndex * 0.1 + techIndex * 0.05 
                    }}
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="tech-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p>Não encontrou a tecnologia que precisa?</p>
          <a href="#contact" className="btn btn-secondary">
            Fale com nossos especialistas
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Technologies;
