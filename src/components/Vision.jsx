import React from 'react';
import { motion } from 'framer-motion';

const Vision = () => {
  const values = [
    {
      title: "Innovation",
      icon: "fa-lightbulb",
      desc: "Pushing boundaries to create solutions that define the future."
    },
    {
      title: "Integrity",
      icon: "fa-shield-halved",
      desc: "Building trust through transparency and unwavering ethical standards."
    },
    {
      title: "Impact",
      icon: "fa-chart-line",
      desc: "Delivering measurable value that transforms businesses and lives."
    }
  ];

  return (
    <section id="vision" className="vision">
        <div className="vision-container">
            <motion.div 
                className="vision-header"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <span className="section-tag">OUR VISION</span>
                <h2>Pioneering the <br />Next Digital Frontier</h2>
                <p>We see a world where technology and human ingenuity converge to solve the most complex challenges of our time. At GTechSolution, our vision is to be the catalyst for this transformation.</p>
            </motion.div>

            <div className="vision-values">
                {values.map((value, index) => (
                    <motion.div 
                        className="value-card"
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                    >
                        <div className="value-icon">
                            <i className={`fa-solid ${value.icon}`}></i>
                        </div>
                        <h3>{value.title}</h3>
                        <p>{value.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Vision;
