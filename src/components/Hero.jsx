import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MousePointer2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
    // Split sentences manually to control the layout better or use the same logic
    const sentence = "My Skills Repository Product Design & Discovery".split(" ");

    return (
        <section className="relative pt-20 pb-0 flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center space-x-2 bg-zinc-900/50 border border-zinc-800 rounded-full px-4 py-2 mb-8 backdrop-blur-sm"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-sm text-zinc-400 font-medium">Available for new projects</span>
                </motion.div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
                    {sentence.map((word, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="inline-block mr-4 last:mr-0"
                        >
                            {["Product", "Design", "&", "Discovery"].includes(word) ? (
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e5e701] to-yellow-400">
                                    {word}
                                </span>
                            ) : (
                                word
                            )}
                        </motion.span>
                    ))}
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="text-xl md:text-2xl text-zinc-400 max-w-2xl leading-relaxed"
                >
                    Um banco de dados interativo com ferramentas inteligentes para explorar e conhecer meu inventário de skills.
                </motion.p>
            </div>
        </section>
    );
}
