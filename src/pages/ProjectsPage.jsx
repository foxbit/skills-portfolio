import React, { useState, useEffect } from 'react';
import { Search, Filter, ArrowRight } from 'lucide-react';
import projectsData from '../data/projects.json';

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState(projectsData.projects);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter projects
  useEffect(() => {
    let filtered = projectsData.projects;

    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter(p => p.type === selectedType);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.company.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.keywords?.some(k => k.toLowerCase().includes(term))
      );
    }

    setFilteredProjects(filtered);
  }, [searchTerm, selectedType]);

  // Get unique project types
  const projectTypes = ['all', ...new Set(projectsData.projects.map(p => p.type))];
  const totalProjects = projectsData.projects.length;
  const totalSectors = projectTypes.length - 1;

  const getTypeColor = (type) => {
    const colors = {
      'Legal Tech': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      'EdTech': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      'Health Tech': 'bg-green-500/10 text-green-400 border-green-500/20',
      'Retail Tech': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      'Fintech': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      'Social & Impacto': 'bg-pink-500/10 text-pink-400 border-pink-500/20',
      'Governo & Indústria': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      'Venture Building': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      'Design Ops & IA': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      'Mobilidade': 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      'Agro': 'bg-lime-500/10 text-lime-400 border-lime-500/20',
      'Sport Tech': 'bg-red-500/10 text-red-400 border-red-500/20',
      'Corporativo B2B': 'bg-slate-500/10 text-slate-300 border-slate-500/20',
      'Construção': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      'Varejo Físico': 'bg-rose-500/10 text-rose-400 border-rose-500/20'
    };
    return colors[type] || 'bg-zinc-800 text-zinc-400';
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="bg-noise" />

      {/* Header */}
      <section className="relative z-10 py-12 border-b border-zinc-800/50 bg-zinc-900/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-4">Meus Projetos</h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Conheça os {totalProjects} projetos que desenvolvi, desde grandes corporações até startups inovadoras
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              placeholder="Buscar projetos... (ex: Carrefour, Health Tech, Discovery)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Type Filter */}
          <div className="flex flex-wrap gap-2">
            <Filter className="w-5 h-5 text-zinc-600 self-center" />
            {projectTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-full font-medium transition-colors border ${selectedType === type
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-zinc-900/50 text-zinc-400 border-zinc-800 hover:bg-zinc-800 hover:text-white'
                  }`}
              >
                {type === 'all' ? 'Todos' : type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-zinc-900/30 border border-zinc-800 rounded-lg overflow-hidden hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/5 transition-all backdrop-blur-sm group"
              >
                {/* Project Header */}
                <div className="px-6 py-4 border-b border-zinc-800/50 bg-zinc-900/20">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-zinc-100 group-hover:text-white transition-colors">{project.name}</h3>
                      <p className="text-sm text-zinc-500">{project.company}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTypeColor(project.type)}`}>
                      {project.type}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="px-6 py-4">
                  <p className="text-zinc-400 mb-6 leading-relaxed">{project.description}</p>

                  {/* Challenge & Solution */}
                  {(project.challenge || project.solution) && (
                    <div className="space-y-4 mb-6">
                      {project.challenge && (
                        <div>
                          <h4 className="text-sm font-semibold text-zinc-300 mb-1">Desafio</h4>
                          <p className="text-sm text-zinc-500">{project.challenge}</p>
                        </div>
                      )}
                      {project.solution && (
                        <div>
                          <h4 className="text-sm font-semibold text-zinc-300 mb-1">Solução</h4>
                          <p className="text-sm text-zinc-500">{project.solution}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Impact */}
                  {project.impact && project.impact.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-zinc-300 mb-2">Impacto</h4>
                      <ul className="space-y-1">
                        {project.impact.slice(0, 2).map((item, idx) => (
                          <li key={idx} className="text-sm text-zinc-500 flex items-start">
                            <span className="text-indigo-500 mr-2">✓</span>
                            {item}
                          </li>
                        ))}
                        {project.impact.length > 2 && (
                          <li className="text-sm text-zinc-600">
                            +{project.impact.length - 2} mais impactos
                          </li>
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Keywords */}
                  {project.keywords && project.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.keywords.slice(0, 3).map((keyword, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-zinc-800 text-zinc-400 border border-zinc-700 px-2 py-1 rounded"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-zinc-800/50 bg-zinc-900/20">
                  <a
                    href="https://portifolio-arcreator.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-400 hover:text-indigo-300 font-medium text-sm flex items-center transition-colors"
                  >
                    Veja mais
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-zinc-500 text-lg">
              Nenhum projeto encontrado para "{searchTerm}"
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedType('all');
              }}
              className="mt-4 text-indigo-400 hover:text-indigo-300 font-medium"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </section>

      {/* Stats */}
      <section className="relative z-10 py-12 border-t border-zinc-800 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-500 mb-2 glow-text">{totalProjects}</div>
              <p className="text-zinc-400">Projetos Principais</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-500 mb-2 glow-text">{totalSectors}</div>
              <p className="text-zinc-400">Setores Diferentes</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-500 mb-2 glow-text">3M+</div>
              <p className="text-zinc-400">Usuários Impactados</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-500 mb-2 glow-text">+R$ 36M</div>
              <p className="text-zinc-400">Eficiência Gerada</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
