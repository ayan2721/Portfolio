import { motion } from 'framer-motion';

const skillsData = [
    {
        category: "Frontend Development",
        skills: [
            { name: "React", level: 85 },
            { name: "JavaScript", level: 75 },
            { name: "HTML5 & CSS3", level: 90 },
            { name: "Tailwind CSS", level: 90 },
        ]
    },
    {
        category: "Backend Development",
        skills: [
            { name: "Node.js & Express", level: 80 },
            { name: "MongoDB & Mongoose", level: 75 },
            { name: "RESTful APIs", level: 85 },
        ]
    },
    {
        category: "Tools & Technologies",
        skills: [
            { name: "Git & GitHub", level: 90 },
            { name: "Docker", level: 60 },
            { name: "AWS", level: 85 },
            { name: "ServiceNow", level: 75 },
            { name: "Azure", level: 80 },
        ]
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

export default function Skills() {
    return (
        <section id="skills" className="py-24 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"></div>

            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={itemVariants} className="text-sm font-bold tracking-widest text-primary uppercase mb-2">
                        What I Know
                    </motion.h2>
                    <motion.h3 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Technical <span className="text-gradient">Skills</span>
                    </motion.h3>
                    <motion.div variants={itemVariants} className="w-24 h-1 bg-primary mx-auto rounded-full mb-8"></motion.div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {skillsData.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: idx * 0.2 }}
                            className="glass-card p-8"
                        >
                            <h4 className="text-xl font-bold text-white mb-8 pb-4 border-b border-slate-700/50">
                                {category.category}
                            </h4>
                            <div className="space-y-6">
                                {category.skills.map((skill, index) => (
                                    <SkillBar key={index} skill={skill} index={index} />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function SkillBar({ skill, index }) {
    return (
        <div>
            <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-slate-300">{skill.name}</span>
                <span className="text-sm font-medium text-primary">{skill.level}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2.5 shadow-inner">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2.5 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)]"
                />
            </div>
        </div>
    );
}
