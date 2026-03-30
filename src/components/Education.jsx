import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const educationData = [
    {
        id: 1,
        degree: "Bachelor of Technology in Computer Science",
institution: "Lovely Professional University",
location: "Jalandhar, Punjab",
year: "2023 - Present",
description: "CGPA : 7.41"
    },
   {
    id: 2,
    degree: "Intermediate",
    institution: "Mirza Ghalib College",
    location: "Gaya, Bihar",
    year: "2021 - 2023",
    description: "Percentage : 62%"
},
{
    id: 3,
    degree: "Matriculation",
    institution: "DAV Public School",
    location: "Gaya, Bihar",
    year: "2020 - 2021",
    description: "Percentage : 69%"
}
];

export default function Education() {
    return (
        <section id="education" className="py-24 relative">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">
                        My Journey
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Education <span className="text-gradient">Timeline</span>
                    </h3>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="max-w-4xl mx-auto relative">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-purple-500 to-transparent opacity-30 rounded-full"></div>

                    <div className="space-y-12">
                        {educationData.map((item, index) => (
                            <TimelineItem key={item.id} item={item} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function TimelineItem({ item, index }) {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`relative flex flex-col md:flex-row items-center justify-between w-full ${isEven ? 'md:flex-row-reverse' : ''}`}
        >
            {/* Connector Dot */}
            <div className="absolute left-[-8px] md:left-1/2 transform md:-translate-x-1/2 w-5 h-5 bg-slate-900 border-4 border-primary rounded-full z-10 shadow-[0_0_10px_rgba(59,130,246,0.6)]"></div>

            {/* Empty space for alternate side on desktop */}
            <div className="hidden md:block w-5/12"></div>

            {/* Content Card */}
            <div className={`w-full md:w-5/12 pl-8 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 text-left'}`}>
                <div className="glass-card p-6 md:p-8 relative group hover:-translate-y-2 transition-transform duration-300">

                    <div className={`flex items-center gap-3 mb-2 ${isEven ? 'md:justify-end' : ''}`}>
                        <FaGraduationCap className="text-primary text-xl" />
                        <span className="text-primary font-bold tracking-wider text-sm">{item.year}</span>
                    </div>

                    <h4 className="text-xl font-bold text-white mb-1">
                        {item.degree}
                    </h4>
                    <h5 className="text-slate-300 text-lg font-medium mb-1">
                        {item.institution}
                    </h5>
                    <h5 className="text-slate-300 text-sm font-medium mb-4">
                        {item.location}
                    </h5>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        {item.description}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
