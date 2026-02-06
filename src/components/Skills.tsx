import { Terminal, Cpu } from 'lucide-react';

const Skills = () => {
    const programmingSkills = [
        "React (TypeScript)", "JavaScript", "WordPress", "Python",
        "C++", "Java", "PHP", "SQL", "C#"
    ];

    const itSkills = [
        "Networking Fundamentals", "POS System Setup & Support",
        "Hardware Troubleshooting", "Software Troubleshooting",
        "Data Retrieval & Backup", "OS Installation & Configuration"
    ];

    return (
        <section id="skills" className="section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Technical <span className="text-gradient">Skills</span></h2>
                    <p className="section-subtitle">A diverse skill set spanning programming and IT support</p>
                </div>

                <div className="skills-grid">
                    {/* Programming Card */}
                    <div className="glass-card skill-category-card" style={{ padding: '32px' }}>
                        <div className="skill-header">
                            <div className="feature-icon-wrapper">
                                <Terminal size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Programming</h3>
                        </div>
                        <div className="skill-tags">
                            {programmingSkills.map((skill) => (
                                <span key={skill} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* IT Specialist Card */}
                    <div className="glass-card skill-category-card" style={{ padding: '32px' }}>
                        <div className="skill-header">
                            <div className="feature-icon-wrapper" style={{ color: 'var(--primary-cyan)', background: 'rgba(34, 211, 238, 0.1)' }}>
                                <Cpu size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>IT Specialist</h3>
                        </div>
                        <div className="skill-tags">
                            {itSkills.map((skill) => (
                                <span key={skill} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
