import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Search,
    Zap,
    Briefcase,
    Globe,
    ArrowUpRight
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import skillsData from '../data/skills_structure.json';

const TOTAL_SKILLS = Object.values(skillsData.skills_by_chapter).reduce((acc, list) => acc + list.length, 0);

function Card({ className, children, href, title, icon: Icon, color }) {
    const isExternal = href?.startsWith('http');
    const Component = isExternal ? 'a' : (href ? Link : motion.div);
    const props = isExternal ? { href, target: "_blank", rel: "noopener noreferrer" } : (href ? { to: href } : {});

    return (
        <Component
            {...props}
            className={twMerge(
                "group relative p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-opacity-100 hover:shadow-2xl hover:-translate-y-1 block h-full",
                className
            )}
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

            <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                    <div className="p-4 bg-zinc-800/50 rounded-2xl group-hover:bg-zinc-800 transition-colors">
                        <Icon className="w-8 h-8 text-zinc-100 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300" />
                    </div>
                    {href && (
                        <ArrowUpRight className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors" />
                    )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
                <p className="text-zinc-400 text-base leading-relaxed flex-grow">
                    {children}
                </p>

                <div className="mt-8 flex items-center text-sm font-semibold text-zinc-500 group-hover:text-white transition-colors">
                    Acessar
                    <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
            </div>
        </Component>
    );
}

export default function NavigationGrid() {
    return (
        <section className="pt-6 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
                <Card
                    href="/job-analyzer"
                    title="Match de vaga"
                    icon={Search}
                    color="from-blue-500 to-cyan-500"
                    className="hover:border-blue-500/50"
                >
                    Cole a descrição de uma vaga e veja como minhas habilidades se alinham com os requisitos.
                </Card>

                <Card
                    href="/projects"
                    title="Meus Projetos"
                    icon={Zap}
                    color="from-indigo-500 to-purple-500"
                    className="hover:border-indigo-500/50"
                >
                    Conheça os projetos que desenvolvi, desde grandes corporações até startups inovadoras.
                </Card>

                <Card
                    href="/skills"
                    title="Minhas Habilidades"
                    icon={Briefcase}
                    color="from-purple-500 to-pink-500"
                    className="hover:border-purple-500/50"
                >
                    Explore a matriz completa de {TOTAL_SKILLS} habilidades desenvolvidas ao longo de minha carreira.
                </Card>

                <Card
                    href="https://portifolio-arcreator.netlify.app/"
                    title="Portfólio Completo"
                    icon={Globe}
                    color="from-green-500 to-emerald-500"
                    className="hover:border-green-500/50"
                >
                    Acesse o site completo com galeria de trabalhos e maiores detalhes sobre minha trajetória.
                </Card>
            </div>
        </section>
    );
}
