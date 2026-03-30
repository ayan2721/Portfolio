import { motion } from 'framer-motion';
import { SiLeetcode, SiHackerrank, SiCodechef, SiGithub } from 'react-icons/si';

const platformsData = [
    {
        id: 1,
        name: "LeetCode",
        username: "@ayanahmadkhan",
        solved: "250+",
        rank: "570,697",
        icon: <SiLeetcode className="text-[#FFA116]" />,
        link: "https://leetcode.com/u/ayanahmadkhan/"
    },
    {
        id: 3,
        name: "GitHub",
        username: "ayan2721",
        solved: "20+ Commits",
        rank: "15 Repos",
        icon: <SiGithub className="text-white" />,
        link: "https://github.com/ayan2721"
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Platforms() {
    return (
        <section id="platforms" className="py-24 relative bg-slate-800/20 w-full overflow-hidden">
            <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl -z-10"></div>

            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={itemVariants} className="text-sm font-bold tracking-widest text-primary uppercase mb-2">
                        Coding Profiles
                    </motion.h2>
                    <motion.h3 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Problem <span className="text-gradient">Solving</span>
                    </motion.h3>
                    <motion.div variants={itemVariants} className="w-24 h-1 bg-primary mx-auto rounded-full mb-8"></motion.div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {platformsData.map((platform) => (
                        <PlatformCard key={platform.id} platform={platform} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

function PlatformCard({ platform }) {
    return (
        <motion.a
            href={platform.link}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            className="glass-card p-6 flex flex-col items-center justify-center text-center group transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]"
        >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {platform.icon}
            </div>
            <h4 className="text-xl font-bold text-white mb-1">{platform.name}</h4>
            <p className="text-slate-400 text-sm mb-4">{platform.username}</p>

            <div className="w-full pt-4 border-t border-slate-700/50 flex justify-between items-center text-sm font-medium">
                <span className="text-slate-300">{platform.solved}</span>
                <span className="text-primary">{platform.rank}</span>
            </div>
        </motion.a>
    );
}
