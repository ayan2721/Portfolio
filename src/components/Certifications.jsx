import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';

const certificationsData = [
    {
        id: 1,
        title: "MERN Stack Development",
        issuer: "Vanillakart",
        date: "Sep' 25 - Nov' 25",
        link: "https://drive.google.com/file/d/1ixzkxxDLP5_5Zwh_mUfaIYECVlpMOSHp/view?usp=sharing"
    },
    {
        id: 2,
        title: "Data Structures and Algorithms",
        issuer: "LPU Centre For Professional Enhancement",
        date: "Jun' 25 - Jul' 25",
        link: "https://drive.google.com/file/d/1BxxGAYHgnB9CL9e2DKDXl0ad05dyRThT/view?usp=sharing"
    },
    {
        id: 3,
        title: "Java Programming",
        issuer: "iamneo",
        date: "Jan' 25 - May' 25",
        link: "https://drive.google.com/file/d/1d8F6GJ5q3cuAa7mP7wv5f9pdj7ZdnIYv/view?usp=sharing"
    },
    
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Certifications() {
    return (
        <section id="certifications" className="py-24 relative bg-slate-800/20 w-full">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={itemVariants} className="text-sm font-bold tracking-widest text-primary uppercase mb-2">
                        Credentials
                    </motion.h2>
                    <motion.h3 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Training & <span className="text-gradient">Certifications</span>
                    </motion.h3>
                    <motion.div variants={itemVariants} className="w-24 h-1 bg-primary mx-auto rounded-full mb-8"></motion.div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {certificationsData.map((cert) => (
                        <motion.div key={cert.id} variants={itemVariants} className="glass-card p-6 flex flex-col items-start group hover:-translate-y-2">
                            <div className="p-3 bg-primary/10 rounded-xl mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <FaCertificate className="text-2xl" />
                            </div>
                            <h4 className="text-lg font-bold text-white mb-2 leading-tight">
                                {cert.title}
                            </h4>
                            <p className="text-slate-400 text-sm mb-1">{cert.issuer}</p>
                            <p className="text-slate-500 text-xs mb-4">{cert.date}</p>

                            <div className="mt-auto pt-4 border-t border-slate-700/50 w-full">
                                <a
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm font-medium text-primary hover:text-blue-400 transition-colors"
                                >
                                    View Credential <FaExternalLinkAlt className="text-xs" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
