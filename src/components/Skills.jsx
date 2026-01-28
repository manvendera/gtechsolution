import React from 'react';
import { motion } from 'framer-motion';

const skillsList = [
    {
        title: "Digital Transformation",
        icon: "fa-rocket",
        desc: "End-to-end modernization of legacy systems and business processes."
    },
    {
        title: "AI & Automation",
        icon: "fa-robot",
        desc: "Deploying generative AI and intelligent automation for strategic growth."
    },
    {
        title: "Cloud Solutions",
        icon: "fa-cloud-arrow-up",
        desc: "Scalable, secure, and resilient cloud architectures for modern enterprises."
    },
    {
        title: "Cybersecurity",
        icon: "fa-shield-halved",
        desc: "Advanced threat detection and protection for digital assets."
    }
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
        <div className="skills-container">
            <motion.div 
                className="section-header"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <span className="section-tag">OUR SKILLS</span>
                <h2 className="section-title">Core Competencies</h2>
                <p className="section-subtitle">Mastering the technologies that shape the future.</p>
            </motion.div>

            <div className="skills-grid">
                {skillsList.map((skill, index) => (
                    <motion.div 
                        className="skill-item"
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                        <div className="skill-icon">
                            <i className={`fa-solid ${skill.icon}`}></i>
                        </div>
                        <h3>{skill.title}</h3>
                        <p>{skill.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Skills;
