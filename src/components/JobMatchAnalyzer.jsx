import React, { useState } from 'react';
import { Search, AlertCircle, CheckCircle, TrendingUp, CheckCircle2 } from 'lucide-react';
import { analyzeJobDescription } from '../services/jobMatchService';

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
    if (percentage >= 80) return 'text-green-400';
    if (percentage >= 60) return 'text-blue-400';
    if (percentage >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getCompatibilityBgColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500/10 border-green-500/20';
    if (percentage >= 60) return 'bg-blue-500/10 border-blue-500/20';
    if (percentage >= 40) return 'bg-yellow-500/10 border-yellow-500/20';
    return 'bg-red-500/10 border-red-500/20';
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-zinc-900/50 rounded-2xl p-8 border border-zinc-800 backdrop-blur-sm">

        <div className="bg-zinc-950 rounded-xl p-4 mb-4 border border-zinc-800 focus-within:border-indigo-500/50 transition-colors">
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Cole aqui a descrição da vaga:
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Exemplo: Buscamos um Product Designer com experiência em UX Research, Design Systems, liderança de equipes e conhecimento em Health Tech..."
            className="w-full h-40 bg-transparent text-zinc-100 placeholder-zinc-600 border-none focus:ring-0 resize-none p-0"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading || !jobDescription.trim()}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-500 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
        >
          {loading ? 'Analisando...' : 'Analisar Compatibilidade'}
        </button>

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-red-400">{error}</p>
          </div>
        )}
      </div>

      {/* Results Section */}
      {result && (
        <div className="space-y-6">
          {/* Compatibility Score */}
          <div className={`${getCompatibilityBgColor(result.compatibility)} rounded-2xl p-8 border-2 transition-all`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-white">Compatibilidade</h3>
              <TrendingUp className={`w-8 h-8 ${getCompatibilityColor(result.compatibility)}`} />
            </div>

            <div className="flex items-baseline space-x-3 mb-6">
              <span className={`text-6xl font-bold ${getCompatibilityColor(result.compatibility)} glow-text`}>
                {result.compatibility}%
              </span>
              <span className="text-zinc-400">
                ({result.summary.totalKeywordsFound} de {result.summary.totalKeywordsRequired} requisitos encontrados)
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-zinc-900/50 rounded-full h-3 mb-6 overflow-hidden">
              <div
                className={`h-3 rounded-full transition-all duration-1000 ease-out ${result.compatibility >= 80 ? 'bg-green-500' :
                  result.compatibility >= 60 ? 'bg-blue-500' :
                    result.compatibility >= 40 ? 'bg-yellow-500' :
                      'bg-red-500'
                  }`}
                style={{ width: `${result.compatibility}%` }}
              />
            </div>

            <p className="text-zinc-300 font-medium text-lg border-t border-zinc-800/50 pt-4 leading-relaxed">
              {result.recommendation}
            </p>
          </div>

          {/* Insights */}
          {result.insights && result.insights.length > 0 && (
            <div className="space-y-3">
              {result.insights.map((insight, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-lg border flex items-start space-x-3 ${insight.type === 'success'
                    ? 'bg-green-500/10 border-green-500/20'
                    : insight.type === 'warning'
                      ? 'bg-yellow-500/10 border-yellow-500/20'
                      : 'bg-blue-500/10 border-blue-500/20'
                    }`}
                >
                  <CheckCircle2
                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${insight.type === 'success'
                      ? 'text-green-400'
                      : insight.type === 'warning'
                        ? 'text-yellow-400'
                        : 'text-blue-400'
                      }`}
                  />
                  <p className="text-zinc-300">{insight.message}</p>
                </div>
              ))}
            </div>
          )}

          {/* Skills by Chapter */}
          {result.summary.skillsByChapter && result.summary.skillsByChapter.length > 0 && (
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Habilidades Encontradas por Área</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.summary.skillsByChapter.map((item, idx) => (
                  <div key={idx} className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-5 hover:border-zinc-700 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-bold text-zinc-200">{item.chapter}</h5>
                      <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded border border-indigo-500/20">
                        {item.count} habilidade{item.count !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {item.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-zinc-300">{skill.id}</p>
                            <p className="text-xs text-zinc-500">{skill.name}</p>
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
            <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-6">
              <h4 className="font-bold text-yellow-200 mb-3">Requisitos Não Encontrados</h4>
              <p className="text-sm text-yellow-500/80 mb-4">
                Estas habilidades não foram encontradas no meu portfólio, mas podem ser desenvolvidas:
              </p>
              <div className="flex flex-wrap gap-2">
                {result.unmatchedKeywords.map((keyword, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-3 py-1 rounded-full"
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
              <h4 className="text-lg font-bold text-white mb-4">Projetos Relacionados</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.relatedProjects.map((project, idx) => (
                  <div key={idx} className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-5 hover:border-indigo-500/30 transition-colors group">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-bold text-zinc-200 group-hover:text-white transition-colors">{project.name}</h5>
                      <span className="text-xs font-semibold px-2 py-1 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
                        {project.type}
                      </span>
                    </div>
                    <p className="text-sm text-indigo-400 mb-2">{project.company}</p>
                    <p className="text-xs text-zinc-500 line-clamp-2">{project.description}</p>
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
            className="w-full py-3 text-zinc-400 hover:text-white font-medium border border-zinc-800 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            Analisar Outra Vaga
          </button>
        </div>
      )}
    </div>
  );
}
