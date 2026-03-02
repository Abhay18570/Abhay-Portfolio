import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import './Hero.css';
import FloatingPlanet from '../FloatingPlanet/FloatingPlanet';
import FallingStars from '../FallingStars/FallingStars';

function Hero() {
  return (
    <section className="hero" id="home">
      <FallingStars />
      <FloatingPlanet className="hero-planet" />

      <motion.div
        className="container hero__content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.div
          className="hero__profile"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="hero__name">
            <span className="hero__name-text">Abhay Sonone</span>
          </h1>
          <div className="hero__title">
            <TypeAnimation
              sequence={[
                'Developer',
                2000,
                'Coder',
                2000,
                'Freelancer',
                2000,
                'Engineer',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="hero__typing"
            />
          </div>
        </motion.div>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Full Stack Developer crafting scalable web experiences with clean code and a
          product-first mindset.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <a className="btn btn--primary" href="#tech">
            View My Work
          </a>
          <a className="btn btn--secondary" href="#contact">
            Get in Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
