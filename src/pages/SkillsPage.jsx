import React, { useState, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import skillsData from '../data/skills_structure.json';

export default function SkillsPage() {
  const [expandedChapter, setExpandedChapter] = useState('chapter_1');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredSkills, setFilteredSkills] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter skills based on search term
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredSkills(skillsData.skills_by_chapter);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = {};

    Object.entries(skillsData.skills_by_chapter).forEach(([chapterId, skills]) => {
      const filteredChapterSkills = skills.filter(skill => 
        skill.name.toLowerCase().includes(term) ||
        skill.keywords.some(kw => kw.toLowerCase().includes(term))
      );
      
      if (filteredChapterSkills.length > 0) {
        filtered[chapterId] = filteredChapterSkills;
      }
    });

    setFilteredSkills(filtered);
  }, [searchTerm]);

  const getChapterColor = (chapterId) => {
    const colors = {
      chapter_1: 'bg-blue-100 text-blue-700',
      chapter_2: 'bg-purple-100 text-purple-700',
      chapter_3: 'bg-green-100 text-green-700',
      chapter_4: 'bg-orange-100 text-orange-700',
      chapter_5: 'bg-red-100 text-red-700',
      chapter_6: 'bg-pink-100 text-pink-700'
    };
    return colors[chapterId] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Minhas Habilidades</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Explore as 29 habilidades desenvolvidas ao longo de minha carreira, organizadas em 6 áreas principais
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar habilidades... (ex: User Research, Figma, Liderança)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </section>

      {/* Skills Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="space-y-6">
          {Object.entries(filteredSkills).map(([chapterId, skills]) => {
            const chapter = skillsData.chapters[chapterId];
            const isExpanded = expandedChapter === chapterId;

            return (
              <div key={chapterId} className="border border-gray-200 rounded-lg overflow-hidden">
                {/* Chapter Header */}
                <button
                  onClick={() => setExpandedChapter(isExpanded ? null : chapterId)}
                  className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4 text-left">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getChapterColor(chapterId)}`}>
                      {chapterId.replace('chapter_', 'Cap. ')}
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">{chapter.title}</h2>
                      <p className="text-sm text-gray-600">{chapter.description}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-600 transition-transform ${
                      isExpanded ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Skills List */}
                {isExpanded && (
                  <div className="px-6 py-4 bg-white border-t border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {skills.map((skill) => (
                        <div
                          key={skill.id}
                          className="p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-bold text-gray-900">{skill.id}</h3>
                            <span className="text-xs font-medium text-gray-500">
                              {skill.name.split('(')[0].trim()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mb-3">{skill.name}</p>
                          
                          {skill.keywords && skill.keywords.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {skill.keywords.slice(0, 3).map((keyword, idx) => (
                                <span
                                  key={idx}
                                  className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                                >
                                  {keyword}
                                </span>
                              ))}
                              {skill.keywords.length > 3 && (
                                <span className="text-xs text-gray-500">
                                  +{skill.keywords.length - 3} mais
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {Object.keys(filteredSkills).length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                Nenhuma habilidade encontrada para "{searchTerm}"
              </p>
              <button
                onClick={() => setSearchTerm('')}
                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
              >
                Limpar busca
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">29</div>
              <p className="text-gray-600">Habilidades Detalhadas</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">6</div>
              <p className="text-gray-600">Áreas de Expertise</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">10+</div>
              <p className="text-gray-600">Anos de Experiência</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
