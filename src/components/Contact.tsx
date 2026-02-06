import { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import Toast from './Toast';

const Contact = () => {
    const form = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<'idle' | 'sending'>('idle');
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    // Initialize EmailJS with your public key
    useEffect(() => {
        emailjs.init('uZSunyEXQNrsHrx6K');
        console.log('EmailJS initialized successfully');
    }, []);

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.current) return;

        setStatus('sending');
        console.log('Attempting to send email...');

        const SERVICE_ID = 'service_y1ooe5c';
        const TEMPLATE_ID = 'template_1kdyjvv';

        emailjs
            .sendForm(
                SERVICE_ID,
                TEMPLATE_ID,
                form.current
            )
            .then(
                (result) => {
                    console.log('SUCCESS!', result.text);
                    setToast({ message: "Message sent! I'll get back to you soon.", type: 'success' });
                    form.current?.reset();
                    setStatus('idle');
                },
                (error) => {
                    console.error('FAILED...', error);
                    const errorMessage = error.text || error.message || 'Failed to send. Please try again later.';
                    setToast({ message: errorMessage, type: 'error' });
                    setStatus('idle');
                },
            );
    };

    return (
        <section id="contact" className="section" style={{ marginBottom: '0' }}>
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="section-subtitle">Have a question or want to work together?</p>
                </div>

                <div className="contact-grid">
                    {/* Contact Info */}
                    <div className="contact-info">
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                            I'm always open to discussing new opportunities, projects, or just having a friendly chat about technology.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <a href="mailto:joshyayeung255@gmail.com" className="glass-card contact-method">
                                <div className="contact-icon">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <span className="contact-label">Email</span>
                                    <span className="contact-value">joshyayeung255@gmail.com</span>
                                </div>
                            </a>

                            <a href="https://www.linkedin.com/in/joshua-yeung-858a12369/" target="_blank" rel="noopener noreferrer" className="glass-card contact-method">
                                <div className="contact-icon">
                                    <Linkedin size={24} />
                                </div>
                                <div>
                                    <span className="contact-label">LinkedIn</span>
                                    <span className="contact-value">Joshua Yeung</span>
                                </div>
                            </a>

                            <a href="https://github.com/jmidoriy1" target="_blank" rel="noopener noreferrer" className="glass-card contact-method">
                                <div className="contact-icon">
                                    <Github size={24} />
                                </div>
                                <div>
                                    <span className="contact-label">GitHub</span>
                                    <span className="contact-value">@jmidoriy1</span>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="glass-card contact-form">
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px' }}>Send Me a Message</h3>
                        <form ref={form} onSubmit={sendEmail} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div className="form-group">
                                <label htmlFor="user_name" className="form-label">Name</label>
                                <input
                                    type="text"
                                    name="user_name"
                                    required
                                    className="form-input"
                                    placeholder="Your name"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="user_email" className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="user_email"
                                    required
                                    className="form-input"
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message" className="form-label">Message</label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    required
                                    className="form-textarea"
                                    placeholder="How can I help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="btn btn-primary"
                                style={{
                                    marginTop: '8px',
                                    opacity: status === 'sending' ? 0.7 : 1,
                                    cursor: status === 'sending' ? 'not-allowed' : 'pointer'
                                }}
                            >
                                {status === 'sending' ? (
                                    'Sending...'
                                ) : (
                                    <><Send size={18} /> Send Message</>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </section>
    );
};

export default Contact;
