import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FaTrophy, FaStar, FaUsers, FaCodeBranch } from 'react-icons/fa';

const achievementsData = [
    { id: 1, title: "Hackathon Participation", value: 3, icon: <FaTrophy /> },
    { id: 2, title: "Open Source PRs", value: 45, icon: <FaCodeBranch />, suffix: "+" },
    { id: 3, title: "GitHub Stars", value: 70, icon: <FaStar />, suffix: "+" },
    { id: 4, title: "Happy Clients", value: 4, icon: <FaUsers />, suffix: "+" },
];

export default function Achievements() {
    return (
        <section id="achievements" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">
                        Milestones
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Key <span className="text-gradient">Achievements</span>
                    </h3>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
                    {achievementsData.map((item, index) => (
                        <AchievementCard key={item.id} item={item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function AchievementCard({ item, index }) {
    const [hasAnimated, setHasAnimated] = useState(false);
    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.round);

    useEffect(() => {
        if (hasAnimated) {
            const controls = animate(count, item.value, { duration: 2, ease: "easeOut" });
            return controls.stop;
        }
    }, [hasAnimated, count, item.value]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            onViewportEnter={() => setHasAnimated(true)}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-6 flex flex-col items-center justify-center text-center group"
        >
            <div className="text-4xl text-primary mb-4 group-hover:scale-110 group-hover:text-blue-400 transition-all duration-300">
                {item.icon}
            </div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 flex items-center justify-center">
                <motion.span>{rounded}</motion.span>
                <span>{item.suffix}</span>
            </div>
            <p className="text-slate-400 text-sm font-medium">{item.title}</p>
        </motion.div>
    );
}
