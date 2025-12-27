import React, { useState } from 'react';
import { Search, AlertCircle, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import { analyzeJobDescription } from '../services/jobMatchService';
import skillsData from '../data/skills_structure.json';

export default function JobMatchAnalyzer() {
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = () => {
    setLoading(true);
    setError(null);
    
    // Simula processamento
    setTimeout(() => {
      const analysisResult = analyzeJobDescription(jobDescription);
      
      if (analysisResult.success) {
        setResult(analysisResult);
        setError(null);
      } else {
        setError(analysisResult.error);
        setResult(null);
      }
      
      setLoading(false);
    }, 500);
  };

  const getCompatibilityColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getCompatibilityBgColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-100';
    if (percentage >= 60) return 'bg-blue-100';
    if (percentage >= 40) return 'bg-yellow-100';
    return 'bg-red-100';
  };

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
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8 border border-blue-200">
        <div className="flex items-start space-x-4 mb-6">
          <div className="bg-blue-600 text-white p-3 rounded-lg">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Analisador de Vagas</h3>
            <p className="text-gray-600 mt-1">
              Cole a descrição de uma vaga e veja como minhas habilidades se alinham com os requisitos
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cole aqui a descrição da vaga:
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Exemplo: Buscamos um Product Designer com experiência em UX Research, Design Systems, liderança de equipes e conhecimento em Health Tech. Requisitos: 5+ anos de experiência, Figma, Jira, testes de usabilidade..."
            className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading || !jobDescription.trim()}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Analisando...' : 'Analisar Compatibilidade'}
        </button>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700">{error}</p>
          </div>
        )}
      </div>

      {/* Results Section */}
      {result && (
        <div className="space-y-6">
          {/* Compatibility Score */}
          <div className={`${getCompatibilityBgColor(result.compatibility)} rounded-lg p-8 border-2 ${getCompatibilityColor(result.compatibility).replace('text', 'border')}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-900">Compatibilidade</h3>
              <TrendingUp className={`w-8 h-8 ${getCompatibilityColor(result.compatibility)}`} />
            </div>

            <div className="flex items-baseline space-x-2 mb-4">
              <span className={`text-5xl font-bold ${getCompatibilityColor(result.compatibility)}`}>
                {result.compatibility}%
              </span>
              <span className="text-gray-600">
                ({result.summary.totalKeywordsFound} de {result.summary.totalKeywordsRequired} requisitos encontrados)
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div
                className={`h-3 rounded-full transition-all ${
                  result.compatibility >= 80 ? 'bg-green-600' :
                  result.compatibility >= 60 ? 'bg-blue-600' :
                  result.compatibility >= 40 ? 'bg-yellow-600' :
                  'bg-red-600'
                }`}
                style={{ width: `${result.compatibility}%` }}
              />
            </div>

            <p className="text-gray-700 font-medium">{result.recommendation}</p>
          </div>

          {/* Insights */}
          {result.insights && result.insights.length > 0 && (
            <div className="space-y-3">
              {result.insights.map((insight, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-lg border flex items-start space-x-3 ${
                    insight.type === 'success'
                      ? 'bg-green-50 border-green-200'
                      : insight.type === 'warning'
                      ? 'bg-yellow-50 border-yellow-200'
                      : 'bg-blue-50 border-blue-200'
                  }`}
                >
                  <CheckCircle
                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      insight.type === 'success'
                        ? 'text-green-600'
                        : insight.type === 'warning'
                        ? 'text-yellow-600'
                        : 'text-blue-600'
                    }`}
                  />
                  <p className="text-gray-700">{insight.message}</p>
                </div>
              ))}
            </div>
          )}

          {/* Skills by Chapter */}
          {result.summary.skillsByChapter && result.summary.skillsByChapter.length > 0 && (
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-4">Habilidades Encontradas por Área</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.summary.skillsByChapter.map((item, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-bold text-gray-900">{item.chapter}</h5>
                      <span className="text-sm font-semibold text-blue-600">
                        {item.count} habilidade{item.count !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {item.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">{skill.id}</p>
                            <p className="text-xs text-gray-600">{skill.name}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Unmatched Keywords */}
          {result.unmatchedKeywords && result.unmatchedKeywords.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h4 className="font-bold text-gray-900 mb-3">Requisitos Não Encontrados</h4>
              <p className="text-sm text-gray-600 mb-3">
                Estas habilidades não foram encontradas no meu portfólio, mas podem ser desenvolvidas:
              </p>
              <div className="flex flex-wrap gap-2">
                {result.unmatchedKeywords.map((keyword, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Related Projects */}
          {result.relatedProjects && result.relatedProjects.length > 0 && (
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-4">Projetos Relacionados</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.relatedProjects.map((project, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-bold text-gray-900">{project.name}</h5>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${getChapterColor('chapter_' + Math.floor(Math.random() * 6 + 1))}`}>
                        {project.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{project.company}</p>
                    <p className="text-xs text-gray-500">{project.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clear Button */}
          <button
            onClick={() => {
              setJobDescription('');
              setResult(null);
              setError(null);
            }}
            className="w-full py-2 text-gray-600 hover:text-gray-900 font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Analisar Outra Vaga
          </button>
        </div>
      )}
    </div>
  );
}
