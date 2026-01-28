import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="hero">
        <div className="hero-background-overlay"></div>
        <div className="hero-3d-scene">
            <div className="hero-3d-sphere">
                <div className="hero-3d-ring"></div>
                <div className="hero-3d-ring"></div>
                <div className="hero-3d-ring"></div>
                <div className="hero-3d-ring"></div>
                <div className="hero-3d-ring"></div>
                <div className="hero-3d-ring"></div>
            </div>
        </div>
        <div className="hero-content-container">
            <div className="hero-main-title">
                <motion.div 
                    className="hero-row"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1 className="outline-text">TOGETHER WE</h1>
                </motion.div>
                <motion.div 
                    className="hero-row secondary-row"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1>REIN<span>&gt;</span>ENTED</h1>
                </motion.div>
            </div>

            <motion.div 
                className="hero-side-content"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
            >
                <div className="accent-bar"></div>
                <h3>Shaping tomorrow, today</h3>
                <p>In a world of constant change, reinvention is a continuous strategy. That's why we work with organizations to rewrite the rules of growth, innovation and resilience.</p>
                <a href="#services" className="hero-cta-link">
                    See what we do <span className="cta-icon">&gt;</span>
                </a>
            </motion.div>
        </div>
    </section>
  );
};

export default Hero;
