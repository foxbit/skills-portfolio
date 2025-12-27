import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Zap, Users, Target, ArrowRight, Briefcase } from 'lucide-react';
import JobMatchAnalyzer from '../components/JobMatchAnalyzer';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('tools');

  const tours = [
    {
      id: 'lead-designer',
      title: 'Contratando um Lead Designer',
      description: 'Veja minha experiência em liderança de design e gestão de equipes',
      icon: Users,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 'product-designer',
      title: 'Buscando um Product Designer Sênior',
      description: 'Explore minha expertise em design de produto e estratégia',
      icon: Target,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      id: 'legal-tech',
      title: 'Especialista em Legal Tech',
      description: 'Conheça meus projetos e conhecimento no setor jurídico',
      icon: Briefcase,
      color: 'bg-green-100 text-green-600'
    }
  ];

  const highlights = [
    {
      number: '10+',
      label: 'Anos de Experiência'
    },
    {
      number: '15+',
      label: 'Projetos Entregues'
    },
    {
      number: '3M+',
      label: 'Usuários Impactados'
    },
    {
      number: '6',
      label: 'Áreas de Expertise'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Angelo Guimarães Rosa
            </h1>
            <p className="text-xl text-gray-700 mb-2">Product Designer</p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Mais de 10 anos criando soluções digitais de alto impacto para grandes empresas e startups
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {highlights.map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">{item.number}</div>
                <div className="text-sm text-gray-600">{item.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/skills"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Explorar Habilidades
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Ver Projetos
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('tools')}
            className={`px-4 py-3 font-medium transition-colors ${
              activeTab === 'tools'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Zap className="w-5 h-5 inline mr-2" />
            Ferramentas Interativas
          </button>
          <button
            onClick={() => setActiveTab('tours')}
            className={`px-4 py-3 font-medium transition-colors ${
              activeTab === 'tours'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Users className="w-5 h-5 inline mr-2" />
            Tours Guiados
          </button>
        </div>

        {/* Tools Tab */}
        {activeTab === 'tools' && (
          <div className="space-y-8">
            {/* Job Match Tool */}
            <JobMatchAnalyzer />

            {/* Skills Search */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-8 border border-purple-200">
              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-purple-600 text-white p-3 rounded-lg">
                  <Search className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Busca por Habilidades</h3>
                  <p className="text-gray-600 mt-1">
                    Procure por habilidades específicas e veja meus projetos relacionados
                  </p>
                </div>
              </div>

              <Link
                to="/skills"
                className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                Ir para Habilidades
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        )}

        {/* Tours Tab */}
        {activeTab === 'tours' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tours.map((tour) => {
              const Icon = tour.icon;
              return (
                <div
                  key={tour.id}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className={`${tour.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{tour.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{tour.description}</p>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center">
                    Explorar Tour
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured Projects */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Projetos em Destaque</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {[
              {
                name: 'App SVA+ Carrefour',
                company: 'Carrefour',
                type: 'Retail Tech',
                impact: 'Redução de 40% no tempo de venda'
              },
              {
                name: 'Portal DPSP',
                company: 'Grupo DPSP',
                type: 'Health Tech',
                impact: 'Aumento de 25% em conversão'
              }
            ].map((project, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                    <p className="text-sm text-gray-600">{project.company}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                    {project.type}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-4">{project.impact}</p>
                <Link to="/projects" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                  Ver Detalhes →
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/projects"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Ver Todos os Projetos
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
