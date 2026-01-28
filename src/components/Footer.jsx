import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const marqueeVariants = {
    animate: {
      x: [0, -100],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "linear",
        },
      },
    },
  };

  return (
    <footer style={{ paddingBottom: '2rem' }}>
        <div className="footer-main">
            <div className="footer-left">
                <motion.div 
                    className="footer-slogan"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    Let there be change
                </motion.div>

                <div className="footer-links-grid">
                    <div className="footer-links-col">
                        <a href="#">Preference Center</a><br /><br />
                        <a href="#">Careers</a><br /><br />
                        <a href="#">About Us</a><br /><br />
                        <a href="#">Contact Us</a><br /><br />
                        <a href="#">Locations</a><br /><br />
                        <a href="#">Sitemap</a>
                    </div>
                    <div className="footer-links-col">
                        <a href="#">Privacy Statement</a><br /><br />
                        <a href="#">Terms & Conditions</a><br /><br />
                        <a href="#">Cookie Policy/Settings</a><br /><br />
                        <a href="#">Accessibility Statement</a>
                    </div>
                </div>
            </div>

            <div className="footer-right" style={{ overflow: 'hidden' }}>
                <div className="footer-pattern">
                    {[1, 2, 3, 4].map((i) => (
                        <motion.div 
                            key={i}
                            className="marquee-line"
                            style={{ display: 'flex', whiteSpace: 'nowrap' }}
                            variants={marqueeVariants}
                            animate="animate"
                        >
                            <motion.span 
                                whileHover={{ opacity: 1, scale: 1.05 }}
                                style={{ marginRight: '2rem', cursor: 'default' }}
                            >
                                CHANGE&nbsp;&nbsp;CHANGE&nbsp;&nbsp;CHANGE
                            </motion.span>
                            <motion.span 
                                whileHover={{ opacity: 1, scale: 1.05 }}
                                style={{ marginRight: '2rem' }}
                            >
                                CHANGE&nbsp;&nbsp;CHANGE&nbsp;&nbsp;CHANGE
                            </motion.span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>

        <div className="footer-bottom-info">
            <p>&copy; 2026 GTechSolution. All Rights Reserved. </p>
        </div>
    </footer>
  );
};

export default Footer;
