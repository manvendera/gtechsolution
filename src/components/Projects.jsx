import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const projectsList = [
    {
        title: "Global Supply Chain Optimization",
        tag: "Logistics",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000",
        desc: "Implemented AI-driven forecasting for a Fortune 500 retailer."
    },
    {
        title: "Digital Banking Revolution",
        tag: "FinTech",
        image: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&q=80&w=1000",
        desc: "Redesigning the core banking experience for 10M+ users."
    },
    {
        title: "Smart Manufacturing Hub",
        tag: "Industry 4.0",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000",
        desc: "Deploying IoT and edge computing across 15 global factories."
    },
    {
        title: "AI-Powered Healthcare",
        tag: "HealthTech",
        image: "https://images.unsplash.com/photo-1505751172107-1014e054ba95?auto=format&fit=crop&q=80&w=1000",
        desc: "Accelerating patient diagnosis using computer vision."
    }
];

const TiltProjectCard = ({ project, index }) => {
    const cardRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e) => {
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY }}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
        >
            <div className="project-card-bg" style={{ backgroundImage: `url(${project.image})` }} />
            <div className="project-content">
                <span className="project-category">{project.tag}</span>
                <h4>{project.title}</h4>
                <p className="project-desc">{project.desc}</p>
            </div>
        </motion.div>
    );
};

const Projects = () => {
  return (
    <section id="projects" className="projects">
        <div className="section-header">
            <motion.h2 
                className="section-title"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                Global Recognition
            </motion.h2>
            <p className="section-subtitle">Delivering high-impact solutions across the globe.</p>
        </div>
        
        <div className="projects-grid">
            {projectsList.map((project, index) => (
                <TiltProjectCard key={index} project={project} index={index} />
            ))}
        </div>
    </section>
  );
};

export default Projects;
