
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

export default function Contact() {
    const [status, setStatus] = useState('');

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">
                        Get In Touch
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Contact <span className="text-gradient">Me</span>
                    </h3>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-8"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col justify-center gap-8"
                    >
                        <div>
                            <h4 className="text-2xl font-bold text-white mb-4">
                                Let's talk about everything!
                            </h4>
                            <p className="text-slate-400 leading-relaxed mb-8">
                                Feel free to get in touch with me. I am always open to discussing new projects, creative ideas or opportunities.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full glass text-primary text-xl">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-400">Email Me At</p>
                                    <a href="mailto:ayanahmad.khan23@lpu.in" className="text-white font-medium hover:text-primary">
                                        ayandavian07@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full glass text-primary text-xl">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-400">Location</p>
                                    <p className="text-white font-medium">Punjab, India</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="glass-card p-8 md:p-10"
                    >
                        <form
                            action="https://formspree.io/f/manpnjnl"
                            method="POST"
                            onSubmit={() => setStatus('sending')}
                            className="space-y-6"
                        >
                            {/* Name */}
                            <div>
                                <label className="block text-sm text-slate-300 mb-2">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 text-white focus:border-primary focus:ring-1 focus:ring-primary"
                                    placeholder="Name"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm text-slate-300 mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 text-white focus:border-primary focus:ring-1 focus:ring-primary"
                                    placeholder="Enter Your Email"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-sm text-slate-300 mb-2">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    required
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/50 text-white focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                                    placeholder="How can I help you?"
                                ></textarea>
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                className="w-full py-3 px-6 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium flex items-center justify-center gap-2 transition-all"
                            >
                                Send Message <FaPaperPlane className="text-sm" />
                            </button>

                            {/* Status */}
                            {status === 'sending' && (
                                <p className="text-yellow-400 text-sm">Sending...</p>
                            )}
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}