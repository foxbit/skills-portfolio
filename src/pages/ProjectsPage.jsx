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

  const getTypeColor = (type) => {
    const colors = {
      'Retail Tech': 'bg-blue-100 text-blue-700',
      'Health Tech': 'bg-green-100 text-green-700',
      'EdTech': 'bg-purple-100 text-purple-700',
      'Legal Tech': 'bg-orange-100 text-orange-700',
      'E-commerce/Retail': 'bg-indigo-100 text-indigo-700',
      'Social': 'bg-pink-100 text-pink-700',
      'Governo/Indústria': 'bg-yellow-100 text-yellow-700',
      'Varejo Físico': 'bg-red-100 text-red-700'
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Meus Projetos</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Conheça os projetos que desenvolvi, desde grandes corporações até startups inovadoras
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar projetos... (ex: Carrefour, Health Tech, Discovery)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Type Filter */}
          <div className="flex flex-wrap gap-2">
            <Filter className="w-5 h-5 text-gray-600 self-center" />
            {projectTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedType === type
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type === 'all' ? 'Todos' : type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Project Header */}
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                      <p className="text-sm text-gray-600">{project.company}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(project.type)}`}>
                      {project.type}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="px-6 py-4">
                  <p className="text-gray-700 mb-4">{project.description}</p>

                  {/* Challenge & Solution */}
                  <div className="space-y-3 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">Desafio</h4>
                      <p className="text-sm text-gray-600">{project.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">Solução</h4>
                      <p className="text-sm text-gray-600">{project.solution}</p>
                    </div>
                  </div>

                  {/* Impact */}
                  {project.impact && project.impact.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Impacto</h4>
                      <ul className="space-y-1">
                        {project.impact.slice(0, 2).map((item, idx) => (
                          <li key={idx} className="text-sm text-gray-600 flex items-start">
                            <span className="text-blue-600 mr-2">✓</span>
                            {item}
                          </li>
                        ))}
                        {project.impact.length > 2 && (
                          <li className="text-sm text-gray-500">
                            +{project.impact.length - 2} mais impactos
                          </li>
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Year */}
                  {project.year && (
                    <div className="text-xs text-gray-500 mb-4">
                      Ano: {project.year}
                    </div>
                  )}

                  {/* Keywords */}
                  {project.keywords && project.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.keywords.slice(0, 3).map((keyword, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center">
                    Ver Detalhes Completos
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              Nenhum projeto encontrado para "{searchTerm}"
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedType('all');
              }}
              className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">10</div>
              <p className="text-gray-600">Projetos Principais</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">8</div>
              <p className="text-gray-600">Setores Diferentes</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">3M+</div>
              <p className="text-gray-600">Usuários Impactados</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">40%</div>
              <p className="text-gray-600">Melhoria Média</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
