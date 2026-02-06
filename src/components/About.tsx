import { Code, Server, Brain } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">About Me</h2>
                    <p className="section-subtitle">Get to know me a little better</p>
                </div>

                <div className="about-grid">
                    {/* Left Side - Text */}
                    <div className="about-text">
                        <p>
                            Hello! I'm a <span className="about-highlight">Junior Programmer</span> with a solid background in <span className="about-highlight">IT Support</span>. My journey in technology started with curiosity about how computers work, which led me to explore both hardware and software.
                        </p>
                        <p>
                            I’m passionate about continuous learning and staying up-to-date with modern technologies. Whether it’s debugging code, setting up networks, or helping users solve technical problems, I approach every challenge with enthusiasm.
                        </p>
                        <p>
                            When I’m not coding or troubleshooting, I explore new programming languages, contribute to open-source projects, and read about emerging tech trends.
                        </p>
                    </div>

                    {/* Right Side - Cards */}
                    <div className="about-cards">
                        <div className="glass-card feature-card">
                            <div className="feature-icon-wrapper">
                                <Code size={24} />
                            </div>
                            <div className="feature-content">
                                <h3>Programming</h3>
                                <p>Building web applications with modern technologies like React and TypeScript.</p>
                            </div>
                        </div>

                        <div className="glass-card feature-card">
                            <div className="feature-icon-wrapper" style={{ color: 'var(--primary-cyan)', background: 'rgba(34, 211, 238, 0.1)' }}>
                                <Server size={24} />
                            </div>
                            <div className="feature-content">
                                <h3>IT Support</h3>
                                <p>Troubleshooting hardware, software, and networking issues efficiently.</p>
                            </div>
                        </div>

                        <div className="glass-card feature-card">
                            <div className="feature-icon-wrapper" style={{ color: '#a855f7', background: 'rgba(168, 85, 247, 0.1)' }}>
                                <Brain size={24} />
                            </div>
                            <div className="feature-content">
                                <h3>Problem Solving</h3>
                                <p>Finding creative solutions to technical challenges with a logical approach.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
