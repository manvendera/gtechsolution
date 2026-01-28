import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const industriesList = [
    { 
        name: "Banking", 
        desc: "Transforming financial services for a digital-first world.", 
        count: "01",
        image: "https://images.unsplash.com/photo-1550565118-3a14e8d0386f?auto=format&fit=crop&q=80&w=1000"
    },
    { 
        name: "Healthcare", 
        desc: "Creating patient-centric solutions with advanced data insights.", 
        count: "02",
        image: "https://images.unsplash.com/photo-1505751172107-1014e054ba95?auto=format&fit=crop&q=80&w=1000"
    },
    { 
        name: "Retail", 
        desc: "Mastering omnichannel commerce for the modern consumer.", 
        count: "03",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000"
    },
    { 
        name: "Manufacturing", 
        desc: "Driving Industry 4.0 through smart automation and IoT.", 
        count: "04",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000"
    }
];

const TiltCard = ({ item, index }) => {
    const cardRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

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
            className="industry-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
        >
            <div className="industry-card-bg" style={{ backgroundImage: `url(${item.image})` }} />
            <div className="industry-card-content">
                <span className="industry-card-num">{item.count}</span>
                <h4>{item.name}</h4>
                <p>{item.desc}</p>
            </div>
        </motion.div>
    );
};

const Industries = () => {
  return (
    <section className="industries">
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
            <motion.p 
                style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '600px', fontSize: '1.2rem' }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
            >
                Deep industry expertise across sectors, delivering tailored solutions that drive measurable impact.
            </motion.p>
        </div>

        <div className="industries-grid">
            {industriesList.map((item, index) => (
                <TiltCard key={index} item={item} index={index} />
            ))}
        </div>
    </section>
  );
};

export default Industries;
