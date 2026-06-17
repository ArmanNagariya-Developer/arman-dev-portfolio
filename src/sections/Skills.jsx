import { motion } from 'framer-motion';
import {
    FaReact,
    FaJs,
    FaHtml5,
    FaCss3Alt,
    FaBootstrap,
    FaPhp,
    FaLaravel,
    FaNodeJs,
    FaGitAlt,
    FaGithub
} from "react-icons/fa";

import {
    SiTailwindcss,
    SiFramer,
    SiMysql,
    SiPostgresql,
    SiSupabase,
    SiPostman,
    SiVite,
} from "react-icons/si";

import { VscCode } from "react-icons/vsc";

const skillsData = [
    {
        category: "Frontend",
        items: [
            { name: "React", icon: FaReact, color: "#61DAFB" },
            { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
            { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
            { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
            { name: "Bootstrap", icon: FaBootstrap, color: "#7952B3" },
            { name: "Framer Motion", icon: SiFramer, color: "#BB4B96" }
        ]
    },
    {
        category: "Backend",
        items: [
            { name: "PHP", icon: FaPhp, color: "#777BB4" },
            { name: "Laravel", icon: FaLaravel, color: "#FF2D20" },
            { name: "Node.js", icon: FaNodeJs, color: "#339933" }
        ]
    },
    {
        category: "Database",
        items: [
            { name: "MySQL", icon: SiMysql, color: "#4479A1" },
            { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
            { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" }
        ]
    },
    {
        category: "Tools & Technologies",
        items: [
            { name: "Git", icon: FaGitAlt, color: "#F05032" },
            { name: "GitHub", icon: FaGithub, color: "#ffffff" },
            { name: "VS Code", icon: VscCode, color: "#007ACC" },
            { name: "Postman", icon: SiPostman, color: "#FF6C37" },
            { name: "Vite", icon: SiVite, color: "#646CFF" }
        ]
    }
];


const Skills = () => {
    return (
        <section id="skills" className="relative w-full py-32 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                    Technical <span className="text-gradient">Arsenal</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                    A comprehensive overview of my technical capabilities and proficiency levels.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {skillsData.map((category, catIdx) => (
                    <motion.div
                        key={catIdx}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: catIdx * 0.2 }}
                        className="glass-card p-8 rounded-3xl border border-border relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-primary/20" />

                        <h3 className="text-2xl font-bold mb-8 relative z-10">{category.category}</h3>

                        <div className="space-y-6 relative z-10">
                            {category.items.map((skill, i) => {
                                const IconComponent = skill.icon;
                                return (
                                    <div key={i}>
                                        <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-foreground">
                    {skill.name}
                </span>

                                            <motion.div
                                                initial={{ opacity: 0, scale: 0 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                                            >
                                                <IconComponent
                                                    className="text-xl hover:scale-125 transition-transform duration-300 cursor-default"
                                                    style={{ color: skill.color }}
                                                />
                                            </motion.div>
                                        </div>

                                        {/*<div className="w-full h-2 bg-muted rounded-full overflow-hidden">*/}
                                        {/*    /!* Progress Bar *!/*/}
                                        {/*    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">*/}
                                        {/*        <motion.div*/}
                                        {/*            initial={{ width: 0 }}*/}
                                        {/*            whileInView={{ width: "100%" }}*/}
                                        {/*            viewport={{ once: true }}*/}
                                        {/*            transition={{ duration: 1, delay: 0.2 + (i * 0.1), ease: "easeOut" }}*/}
                                        {/*            className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full"*/}
                                        {/*        />*/}
                                        {/*    </div>*/}
                                        {/*</div>*/}
                                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: "100%" }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.2 + (i * 0.1), ease: "easeOut" }}
                                                className="h-full rounded-full"
                                                style={{
                                                    background: `linear-gradient(to right, ${skill.color}, ${skill.color}88)`
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;