import React, { useState, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import skillsData from '../data/skills_structure.json';

export default function SkillsPage() {
  const [expandedChapter, setExpandedChapter] = useState('chapter_1');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredSkills, setFilteredSkills] = useState({});

  const totalSkills = Object.values(skillsData.skills_by_chapter).reduce((acc, list) => acc + list.length, 0);
  const totalChapters = Object.keys(skillsData.chapters).length;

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
      chapter_1: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      chapter_2: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      chapter_3: 'bg-green-500/10 text-green-400 border-green-500/20',
      chapter_4: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      chapter_5: 'bg-red-500/10 text-red-400 border-red-500/20',
      chapter_6: 'bg-pink-500/10 text-pink-400 border-pink-500/20'
    };
    return colors[chapterId] || 'bg-zinc-800 text-zinc-400';
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="bg-noise" />

      {/* Header */}
      <section className="relative z-10 py-12 border-b border-zinc-800/50 bg-zinc-900/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-4">Minhas Habilidades</h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Explore as {totalSkills} habilidades desenvolvidas ao longo de minha carreira, organizadas em {totalChapters} áreas principais
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar habilidades... (ex: User Research, Figma, Liderança)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>
      </section>

      {/* Skills Content */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="space-y-6">
          {Object.entries(filteredSkills).map(([chapterId, skills]) => {
            const chapter = skillsData.chapters[chapterId];
            const isExpanded = expandedChapter === chapterId;

            return (
              <div key={chapterId} className="border border-zinc-800 rounded-lg overflow-hidden bg-zinc-900/30 backdrop-blur-sm">
                {/* Chapter Header */}
                <button
                  onClick={() => setExpandedChapter(isExpanded ? null : chapterId)}
                  className="w-full px-6 py-4 hover:bg-zinc-800/50 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4 text-left">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getChapterColor(chapterId)}`}>
                      {chapterId.replace('chapter_', 'Cap. ')}
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-zinc-100">{chapter.title}</h2>
                      <p className="text-sm text-zinc-500">{chapter.description}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-500 transition-transform ${isExpanded ? 'transform rotate-180' : ''
                      }`}
                  />
                </button>

                {/* Skills List */}
                {isExpanded && (
                  <div className="px-6 py-4 border-t border-zinc-800 bg-zinc-900/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {skills.map((skill) => (
                        <div
                          key={skill.id}
                          className="p-4 bg-zinc-800/50 rounded-lg border border-zinc-700/50 hover:border-indigo-500/30 transition-all group"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-bold text-zinc-200 group-hover:text-white transition-colors">{skill.id}</h3>
                            <span className="text-xs font-medium text-zinc-500">
                              {skill.name.split('(')[0].trim()}
                            </span>
                          </div>
                          <p className="text-sm text-zinc-400 mb-3">{skill.name}</p>

                          {skill.keywords && skill.keywords.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {skill.keywords.slice(0, 3).map((keyword, idx) => (
                                <span
                                  key={idx}
                                  className="text-xs bg-zinc-900 text-zinc-400 border border-zinc-700 px-2 py-1 rounded"
                                >
                                  {keyword}
                                </span>
                              ))}
                              {skill.keywords.length > 3 && (
                                <span className="text-xs text-zinc-600">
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
              <p className="text-zinc-500 text-lg">
                Nenhuma habilidade encontrada para "{searchTerm}"
              </p>
              <button
                onClick={() => setSearchTerm('')}
                className="mt-4 text-indigo-400 hover:text-indigo-300 font-medium"
              >
                Limpar busca
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 py-12 border-t border-zinc-800 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-500 mb-2 glow-text">{totalSkills}</div>
              <p className="text-zinc-400">Habilidades Detalhadas</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-500 mb-2 glow-text">{totalChapters}</div>
              <p className="text-zinc-400">Áreas de Expertise</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-500 mb-2 glow-text">10+</div>
              <p className="text-zinc-400">Anos de Experiência</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
