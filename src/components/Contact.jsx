import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="contact">
        <div className="section-header">
            <motion.h2 
                className="section-title"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                Get in Touch
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
            >
                Ready to start your transformation journey? Contact us today.
            </motion.p>
        </div>

        <div className="contact-container">
            <motion.div 
                className="contact-info"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
            >
                <div className="contact-info-item">
                    <div className="contact-icon"><i className="fa-solid fa-location-dot"></i></div>
                    <div className="contact-text">
                        <h4>Our Location</h4>
                        <p>123 Innovation Drive, Tech City, TC 90210</p>
                    </div>
                </div>
                
                <div className="contact-info-item">
                    <div className="contact-icon"><i className="fa-solid fa-phone"></i></div>
                    <div className="contact-text">
                        <h4>Phone Number</h4>
                        <p>+1 (555) 123-4567</p>
                    </div>
                </div>

                <div className="contact-info-item">
                    <div className="contact-icon"><i className="fa-solid fa-envelope"></i></div>
                    <div className="contact-text">
                        <h4>Email Address</h4>
                        <p>hello@gtechsolution.com</p>
                    </div>
                </div>
            </motion.div>

            <motion.div 
                className="contact-form"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
            >
                <form>
                    <div className="form-group">
                        <input type="text" className="form-control" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                        <input type="email" className="form-control" placeholder="Your Email" required />
                    </div>
                    <div className="form-group">
                        <textarea className="form-control" placeholder="Your Message" required></textarea>
                    </div>
                    <motion.button 
                        type="submit" 
                        className="btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Send Message
                    </motion.button>
                </form>
            </motion.div>
        </div>
    </section>
  );
};

export default Contact;
