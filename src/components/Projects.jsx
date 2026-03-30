import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
    {
        id: 1,
        title: "INSTA MART - A E-Commerce Platform",
        description: "A full-stack e-commerce solution with user authentication, product management, and Stripe payment integration. Features a responsive admin dashboard.",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
        tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
        githubUrl: "https://github.com/ayan2721/E-COMMERCE-WEBSITE",
        liveUrl: "https://ecommerce-vercel-two.vercel.app/"
    },
    {
        id: 2,
        title: "BookMyShow - A Movie Ticket Booking Platform",
        description: "A full-stack movie ticket booking platform where users can browse movies, check show timings, and book tickets. Includes real-time seat selection and booking updates.",
        image: "https://getlogo.net/wp-content/uploads/2020/04/bookmyshow-logo-vector.png",
        tags: ["React", "Socket.io", "Express", "MongoDB"],
        githubUrl: "https://github.com/ayan2721/movieapp",
        liveUrl: "https://movieapp-topaz-sigma.vercel.app/"
    },
    {
        id: 3,
        title: "Dice Game",
        description: "A fun interactive dice game where players roll dice and compete based on random outcomes. Built with React and styled using Tailwind CSS for a responsive UI.",
        image: "https://img.freepik.com/premium-vector/d-white-dice_118813-4506.jpg",
        tags: ["React", "HTML", "Tailwind CSS"],
        githubUrl: "#",
        liveUrl: "https://dicegame-pi-roan.vercel.app/"
    }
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
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Projects() {
    return (
        <section id="projects" className="py-24 relative bg-slate-800/20">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={itemVariants} className="text-sm font-bold tracking-widest text-primary uppercase mb-2">
                        My Work
                    </motion.h2>
                    <motion.h3 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Featured <span className="text-gradient">Projects</span>
                    </motion.h3>
                    <motion.div variants={itemVariants} className="w-24 h-1 bg-primary mx-auto rounded-full mb-8"></motion.div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projectsData.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

function ProjectCard({ project }) {
    return (
        <motion.div
            variants={itemVariants}
            className="glass-card group overflow-hidden flex flex-col h-full"
        >
            <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                </h4>
                <p className="text-slate-400 text-sm mb-4 flex-grow leading-relaxed">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, index) => (
                        <span key={index} className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-700/50 text-blue-300 border border-slate-600/50">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex gap-4 mt-auto">
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                        <FaGithub /> Code
                    </a>
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-primary transition-colors"
                    >
                        <FaExternalLinkAlt /> Live Demo
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
