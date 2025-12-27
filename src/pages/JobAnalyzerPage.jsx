import React from 'react';
import JobMatchAnalyzer from '../components/JobMatchAnalyzer';

export default function JobAnalyzerPage() {
    return (
        <div className="min-h-screen bg-zinc-950 py-12">
            <div className="bg-noise" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white">Match de Vaga</h1>
                    <p className="mt-2 text-zinc-400">
                        Cole a descrição de uma vaga e veja como minhas habilidades se alinham com os requisitos.
                    </p>
                </div>
                <JobMatchAnalyzer />
            </div>
        </div>
    );
}
