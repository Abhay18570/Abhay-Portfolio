import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './TechStack.css'
import { techStackData } from '../../data/techStackData'

function TechStack() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section tech" id="tech">
      <div className="section__container">
        <div className="tech__header">
          <h2 className="section__title">Tech Stack</h2>
          <p className="section__subtitle">
            A comprehensive toolkit of modern technologies and frameworks I use to build
            scalable, efficient, and user-centric applications.
          </p>
        </div>

        <div className="tech__grid" ref={ref}>
          {techStackData.map((tech, index) => (
            <motion.div
              key={tech.id}
              className="tech__card glass-card"
              style={{
                '--delay': `${tech.delayIndex * 0.08}s`,
                '--color': tech.color,
              }}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="tech__logo-wrapper">
                <img src={tech.logo} alt={tech.name} className="tech__logo" />
              </div>
              <div className="tech__glow" />
              <h3 className="tech__name">{tech.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack
