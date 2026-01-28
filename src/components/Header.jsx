import React, { useState } from 'react';

const Header = () => {
    const [isNavOpen, setIsNavOpen] = useState(false);

    const toggleNav = () => {
        setIsNavOpen(!isNavOpen);
    };

    return (
        <header>
            <div className="logo">
                <h2 className="logoText">GTech<span>Solution</span></h2>
            </div>
            
            <nav className={isNavOpen ? 'active' : ''}>
                <ul>
                    <li><a href="#home" onClick={() => setIsNavOpen(false)}>Home</a></li>
                    <li><a href="#about" onClick={() => setIsNavOpen(false)}>About Us</a></li>
                    <li><a href="#vision" onClick={() => setIsNavOpen(false)}>Our Vision</a></li>
                    <li><a href="#projects" onClick={() => setIsNavOpen(false)}>Projects</a></li>
                    <li><a href="#skills" onClick={() => setIsNavOpen(false)}>Skills</a></li>
                    <li><a href="#contact" className="btn-contact" onClick={() => setIsNavOpen(false)}>Contact Us</a></li>
                </ul>
            </nav>

            <button 
                className={`hamburger-menu ${isNavOpen ? 'active' : ''}`}
                aria-label="Toggle navigation"
                onClick={toggleNav}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
        </header>
    );
};

export default Header;
