import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Palette,
    Layout,
    Box,
    Users,
    Terminal,
    Cpu,
    ArrowUpRight,
    Search,
    Briefcase,
    Zap
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import skillsData from '../data/skills_structure.json';

const TOTAL_SKILLS = Object.values(skillsData.skills_by_chapter).reduce((acc, list) => acc + list.length, 0);

function Card({ className, children, href, title, icon: Icon }) {
    const Component = href ? Link : motion.div;
    const props = href ? { to: href } : {};

    return (
        <Component
            {...props}
            className={twMerge(
                "group relative p-6 rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm overflow-hidden transition-colors hover:border-indigo-500/50",
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-zinc-800/50 rounded-2xl group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors">
                        <Icon className="w-6 h-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300" />
                    </div>
                    {href && (
                        <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
                    )}
                </div>

                <h3 className="text-xl font-bold text-zinc-100 mb-2">{title}</h3>
                <div className="text-zinc-400 text-sm leading-relaxed flex-grow">
                    {children}
                </div>
            </div>
        </Component>
    );
}

export default function SkillsBento() {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                    Arsenal & <span className="text-zinc-500">Expertise</span>
                </h2>
                <p className="text-xl text-zinc-400 max-w-2xl">
                    Um conjunto de habilidades refinado ao longo de uma década, focado em entregar valor real através do design.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[280px]">
                {/* Main Navigation Cards - Large */}
                <Card
                    href="/job-analyzer"
                    title="Analisador de Vagas"
                    icon={Search}
                    className="md:col-span-2 bg-gradient-to-br from-zinc-900 to-zinc-900/50"
                >
                    Ferramenta exclusiva com IA para analisar a compatibilidade do seu perfil com vagas do mercado. Cole a descrição e receba insights detalhados.
                </Card>

                <Card
                    href="/guided-tour"
                    title="Tours Guiados"
                    icon={Users}
                    className="md:col-span-2 lg:col-span-1"
                >
                    Experiências narrativas personalizadas para Recrutadores, Lead Designers e Product Managers.
                </Card>

                <Card
                    href="/projects"
                    title="Meus Projetos"
                    icon={Zap} // Fixed: Using Zap from lucide-react instead of Lightning
                    className="md:col-span-1 lg:row-span-2"
                >
                    Portfolio completo com cases de sucesso em Retail, Health Tech e Legal Tech. Resultados reais e mensuráveis.
                </Card>

                {/* Skill Cards */}
                <Card title="UX Research" icon={Users} className="md:col-span-1">
                    Discovery contínuo, entrevistas em profundidade, testes de usabilidade e mapeamento de jornadas complexas.
                </Card>

                <Card title="UI Design" icon={Palette} className="md:col-span-1">
                    Interfaces pixel-perfect, design de interação refinado e estética moderna com foco em acessibilidade.
                </Card>

                <Card
                    href="/skills"
                    title="Todas as Habilidades"
                    icon={Briefcase}
                    className="md:col-span-2 bg-indigo-900/10 border-indigo-500/20"
                >
                    Explore a matriz completa de {TOTAL_SKILLS} competências técnicas e comportamentais detalhadas.
                </Card>

                <Card title="Product Strategy" icon={Box} className="md:col-span-1">
                    Visão de produto, métricas de sucesso, roadmap e alinhamento estratégico com stakeholders.
                </Card>

                <Card title="Design Systems" icon={Layout} className="md:col-span-1">
                    Construção e manutenção de bibliotecas de componentes escaláveis e documentação viva.
                </Card>

                <Card title="Frontend & Tech" icon={Terminal} className="md:col-span-1">
                    React, Tailwind CSS, Framer Motion. A ponte perfeita entre design e engenharia.
                </Card>

                <Card title="AI & Automation" icon={Cpu} className="md:col-span-1 lg:col-span-2">
                    Integração de Inteligência Artificial no fluxo de design e automação de processos criativos.
                </Card>
            </div>
        </section>
    );
}
