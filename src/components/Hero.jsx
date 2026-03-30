import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import profileImg from "../assets/Screenshot 2024-02-10 235306.png";
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Hero() {
    return (
        <section id="home" className="min-h-screen pt-20 flex items-center relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Side: Photo */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="order-2 lg:order-1 flex justify-center lg:justify-end"
                >
                    <div className="relative w-72 h-72 flex items-center justify-center">
    
    {/* Glow */}
    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 blur-2xl opacity-30 z-0"></div>

    {/* Image */}
    <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-4 border-blue-500">
       <img
    src={profileImg}
    alt="My Professional Photo"
    className="w-full h-full"
/>
    </div>

</div>
                </motion.div>

                {/* Right Side: Intro */}
                <motion.div
                    className="order-1 lg:order-2 text-center lg:text-left"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p variants={itemVariants} className="text-primary font-medium tracking-wide mb-2">
                        Hey there, I am
                    </motion.p>
                    <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-white">
                        AYAN AHMAD <span className="text-gradient">KHAN</span>
                    </motion.h1>
                    <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl text-slate-300 mb-6 font-light">
                        Aspiring Software Engineer
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-slate-400 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                         designing and developing scalable full-stack applications and cloud solutions, blending technology and creativity to deliver powerful digital experiences.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
                       <a
    href="/resume.pdf"
    download="Ayan_Ahmad_Khan_Resume.pdf"
    className="inline-block px-8 py-3 rounded-full bg-primary hover:bg-primary-dark text-white font-medium transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transform hover:-translate-y-1"
>
    Download Resume
</a>
                        <div className="flex gap-4">
                            <SocialIcon href="https://github.com/ayan2721" icon={<FaGithub />} />
                            <SocialIcon href="https://www.linkedin.com/in/ayan-ahmad-khan-422776283/" icon={<FaLinkedin />} />
                            <SocialIcon href="https://leetcode.com/u/ayanahmadkhan/" icon={<SiLeetcode />} />
                        </div>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}

function SocialIcon({ icon, href }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center rounded-full glass hover:bg-primary/20 hover:text-primary transition-all duration-300 text-slate-300 text-xl transform hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
        >
            {icon}
        </a>
    );
}
