import { ArrowDown, Mail, Briefcase } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-glow"></div>

            <div className="container">
                {/* Badge */}
                <div className="status-badge">
                    <span className="ping-dot"></span>
                    <span>Available for opportunities</span>
                </div>

                <h1 className="hero-title">
                    Hi, I’m <span className="text-gradient">Joshua Yeung</span>
                </h1>

                <p className="hero-subtitle">
                    Junior Programmer & IT Specialist
                </p>

                <p className="hero-description">
                    A passionate and eager learner with a strong foundation in programming and IT support. Committed to continuous growth, problem-solving, and building technology solutions that make a difference.
                </p>

                <div className="hero-actions">
                    <a href="#projects" className="btn btn-primary">
                        <Briefcase size={20} /> View Projects
                    </a>
                    <a href="#contact" className="btn btn-outline">
                        <Mail size={20} /> Contact Me
                    </a>
                </div>
            </div>

            <div style={{ position: 'absolute', bottom: '40px', animation: 'float 2s ease-in-out infinite' }}>
                <ArrowDown size={24} style={{ opacity: 0.5 }} />
            </div>
        </section>
    );
};

export default Hero;
