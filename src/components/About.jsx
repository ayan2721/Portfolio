import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaCloud } from 'react-icons/fa';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function About() {
    return (
        <section id="about" className="py-24 relative overflow-hidden bg-slate-800/20">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl -z-10"></div>

            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={itemVariants} className="text-sm font-bold tracking-widest text-primary uppercase mb-2">
                        Get To Know Me
                    </motion.h2>

                    <motion.h3 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-6">
                        About <span className="text-gradient">Me</span>
                    </motion.h3>

                    <motion.div variants={itemVariants} className="w-24 h-1 bg-primary mx-auto rounded-full mb-8"></motion.div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* Main text box */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-7 glass-card p-8 md:p-10"
                    >
                        <h4 className="text-2xl font-semibold mb-4 text-white">
                            Aspiring Cloud & Full-Stack Developer
                        </h4>

                        <p className="text-slate-300 leading-relaxed mb-6">
                            I am an aspiring software engineer passionate about building scalable web applications and cloud-powered solutions. My journey in the technology began with curiosity about how modern applications work, which led me to explore full-stack development and cloud computing.
                        </p>

                        <p className="text-slate-300 leading-relaxed">
                            I work with modern technologies like React, JavaScript, and backend tools to build complete applications from frontend interfaces to backend services. I am also expanding my knowledge in cloud platforms and deployment practices to build reliable and scalable systems that deliver seamless digital experiences.
                        </p>
                    </motion.div>

                    {/* Cards */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                        className="lg:col-span-5 flex flex-col gap-6"
                    >
                        <FeatureCard
                            icon={<FaLaptopCode />}
                            title="Full-Stack Development"
                            desc="Building end-to-end web applications with modern frontend and backend technologies."
                        />

                        <FeatureCard
                            icon={<FaCloud />}
                            title="Cloud & Deployment"
                            desc="Learning to deploy scalable applications using cloud platforms and modern DevOps practices."
                        />

                        <FeatureCard
                            icon={<FaCode />}
                            title="Clean & Scalable Code"
                            desc="Writing maintainable and efficient code that supports long-term growth and scalability."
                        />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

function FeatureCard({ icon, title, desc }) {
    return (
        <motion.div
            variants={itemVariants}
            className="flex items-start gap-4 glass-card p-6 border-l-4 border-l-primary group"
        >
            <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-primary text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                {icon}
            </div>

            <div>
                <h5 className="text-lg font-semibold text-white mb-2">{title}</h5>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
        </motion.div>
    );
}