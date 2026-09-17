/**
 * Serviço de análise de vagas com IA
 * Compara descrição de vaga com as habilidades do Angelo
 */

import skillsData from '../data/skills_structure.json';
import projectsData from '../data/projects.json';

// Combina todas as habilidades em um texto para análise
const getAllSkillsText = () => {
  let text = '';
  Object.entries(skillsData.skills_by_chapter).forEach(([chapterId, skills]) => {
    const chapter = skillsData.chapters[chapterId];
    text += `${chapter.title}: `;
    text += skills.map(s => `${s.id} ${s.name}`).join(', ');
    text += '. ';
  });
  return text;
};

/**
 * Verifica se `needle` ocorre em `haystack` respeitando fronteira de palavra.
 * O sufixo plural opcional evita falsos negativos (ex: "stakeholder" x "stakeholders")
 * e a fronteira evita falsos positivos (ex: "ai" dentro de "baixa").
 */
const containsTerm = (haystack, needle) => {
  if (!needle) return false;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-zà-ÿ0-9])${escaped}s?(?=[^a-zà-ÿ0-9]|$)`, 'i').test(haystack);
};

// Extrai keywords da descrição da vaga
const extractJobKeywords = (jobDescription) => {
  const keywords = [];
  const lowerDesc = jobDescription.toLowerCase();

  // Procura por palavras-chave conhecidas
  const commonKeywords = [
    // Pesquisa e Discovery
    'user research', 'pesquisa de usuário', 'pesquisa com usuários', 'usability testing', 'teste de usabilidade',
    'product discovery', 'discovery', 'etnografia', 'ethnography', 'contextual inquiry', 'entrevistas',
    'journey mapping', 'mapeamento de jornada', 'persona', 'personas', 'jobs to be done', 'jtbd', 'a/b testing', 'teste a/b',
    // Design de Produto e UI
    'figma', 'design system', 'design systems', 'sistema de design', 'ui design', 'ux design', 'ux writing',
    'product design', 'design de produto', 'wireframing', 'prototyping', 'prototipagem', 'information architecture',
    'arquitetura de informação', 'accessibility', 'acessibilidade', 'wcag', 'design ops', 'design tokens', 'storybook',
    // Estratégia e Liderança
    'leadership', 'liderança', 'team management', 'gestão de equipes', 'gestão de stakeholders', 'stakeholder',
    'mentoring', 'mentoria', 'strategy', 'estratégia', 'roadmap', 'prd', 'requirements', 'okr', 'data-driven',
    // Metodologias
    'agile', 'ágil', 'scrum', 'kanban', 'jira', 'miro', 'maze', 'design thinking', 'lean ux', 'lean startup',
    'design sprint', 'service design', 'double diamond', 'spec driven', 'spec-driven',
    // Design Engineering e IA
    'react', 'typescript', 'javascript', 'html', 'css', 'tailwind', 'front-end', 'frontend', 'component library',
    'design engineering', 'design to code', 'ai', 'artificial intelligence', 'inteligência artificial', 'llm',
    'claude', 'prompt engineering', 'agentic', 'agentic workflows', 'ai-augmented', 'automation', 'automação',
    'ai-code', 'lovable', 'supabase', 'postgresql', 'sql', 'pgvector', 'rag', 'github', 'analytics',
    // Setores e tipos de produto
    'health tech', 'healthtech', 'legal tech', 'legaltech', 'edtech', 'retail tech', 'fintech', 'fintechs',
    'govtech', 'e-commerce', 'ecommerce', 'saas', 'b2b', 'b2c', 'b2e', 'marketplace', 'mobilidade', 'agro',
    'startup', 'venture studio', 'mvp', 'lgpd'
  ];

  // Escapa e aplica fronteira de palavra para evitar falsos positivos
  // (ex: "ai" casando dentro de "mais", "prd" dentro de outras palavras)
  commonKeywords.forEach(keyword => {
    if (containsTerm(lowerDesc, keyword)) {
      keywords.push(keyword);
    }
  });

  return keywords;
};

// Calcula score de compatibilidade
const calculateCompatibilityScore = (jobKeywords) => {
  let totalScore = 0;
  let matchedSkills = [];
  let unmatchedKeywords = [];

  // Verifica cada keyword da vaga contra as habilidades
  jobKeywords.forEach(keyword => {
    let found = false;

    Object.entries(skillsData.skills_by_chapter).forEach(([chapterId, skills]) => {
      skills.forEach(skill => {
        const skillText = `${skill.id} ${skill.name}`.toLowerCase();
        const keywordMatches = skill.keywords.some(kw =>
          containsTerm(kw, keyword) || containsTerm(keyword, kw)
        );

        if (containsTerm(skillText, keyword) || keywordMatches) {
          totalScore += 10;
          if (!matchedSkills.find(s => s.id === skill.id)) {
            matchedSkills.push({
              id: skill.id,
              name: skill.name,
              chapter: chapterId
            });
          }
          found = true;
        }
      });
    });

    if (!found) {
      unmatchedKeywords.push(keyword);
    }
  });

  // Calcula percentual
  const maxScore = jobKeywords.length * 10;
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  return {
    percentage: Math.min(percentage, 100),
    matchedSkills: matchedSkills.slice(0, 10),
    unmatchedKeywords: unmatchedKeywords,
    totalMatches: matchedSkills.length,
    totalKeywords: jobKeywords.length
  };
};

// Agrupa habilidades por capítulo
const groupSkillsByChapter = (skills) => {
  const grouped = {};

  skills.forEach(skill => {
    const chapter = skill.chapter;
    if (!grouped[chapter]) {
      grouped[chapter] = [];
    }
    grouped[chapter].push(skill);
  });

  return grouped;
};

// Encontra projetos relacionados
const findRelatedProjects = (matchedSkills) => {
  const relatedProjects = [];

  projectsData.projects.forEach(project => {
    let score = 0;

    if (project.skills) {
      project.skills.forEach(skillId => {
        if (matchedSkills.find(s => s.id === skillId)) {
          score += 1;
        }
      });
    }

    if (score > 0) {
      relatedProjects.push({
        ...project,
        relevanceScore: score
      });
    }
  });

  return relatedProjects.sort((a, b) => b.relevanceScore - a.relevanceScore).slice(0, 5);
};

/**
 * Analisa uma descrição de vaga e retorna compatibilidade
 */
export const analyzeJobDescription = (jobDescription) => {
  if (!jobDescription || jobDescription.trim().length === 0) {
    return {
      error: 'Por favor, cole uma descrição de vaga válida',
      success: false
    };
  }

  try {
    // Extrai keywords da vaga
    const jobKeywords = extractJobKeywords(jobDescription);

    if (jobKeywords.length === 0) {
      return {
        error: 'Não foi possível identificar requisitos na descrição. Tente colar uma descrição mais detalhada.',
        success: false
      };
    }

    // Calcula compatibilidade
    const compatibility = calculateCompatibilityScore(jobKeywords);

    // Agrupa habilidades por capítulo
    const skillsByChapter = groupSkillsByChapter(compatibility.matchedSkills);

    // Encontra projetos relacionados
    const relatedProjects = findRelatedProjects(compatibility.matchedSkills);

    // Gera insights
    const insights = generateInsights(compatibility, jobKeywords);

    return {
      success: true,
      compatibility: compatibility.percentage,
      summary: {
        totalKeywordsFound: compatibility.totalMatches,
        totalKeywordsRequired: compatibility.totalKeywords,
        skillsByChapter: Object.keys(skillsByChapter).map(chapterId => ({
          chapter: skillsData.chapters[chapterId].title,
          skills: skillsByChapter[chapterId],
          count: skillsByChapter[chapterId].length
        }))
      },
      matchedSkills: compatibility.matchedSkills,
      unmatchedKeywords: compatibility.unmatchedKeywords,
      relatedProjects: relatedProjects,
      insights: insights,
      recommendation: generateRecommendation(compatibility.percentage)
    };
  } catch (error) {
    return {
      error: 'Erro ao analisar a vaga. Tente novamente.',
      success: false,
      details: error.message
    };
  }
};

// Gera insights sobre a compatibilidade
const generateInsights = (compatibility, jobKeywords) => {
  const insights = [];

  if (compatibility.percentage >= 80) {
    insights.push({
      type: 'success',
      message: 'Excelente compatibilidade! Você atende a praticamente todos os requisitos da vaga.'
    });
  } else if (compatibility.percentage >= 60) {
    insights.push({
      type: 'success',
      message: 'Boa compatibilidade! Você atende a maioria dos requisitos da vaga.'
    });
  } else if (compatibility.percentage >= 40) {
    insights.push({
      type: 'warning',
      message: 'Compatibilidade moderada. Você atende a alguns requisitos, mas faltam habilidades específicas.'
    });
  } else {
    insights.push({
      type: 'info',
      message: 'Compatibilidade baixa. Você pode precisar desenvolver algumas habilidades específicas para esta vaga.'
    });
  }

  if (compatibility.unmatchedKeywords.length > 0) {
    insights.push({
      type: 'info',
      message: `Habilidades não encontradas: ${compatibility.unmatchedKeywords.slice(0, 3).join(', ')}${compatibility.unmatchedKeywords.length > 3 ? ' e mais...' : ''}`
    });
  }

  return insights;
};

// Gera recomendação baseada no score
const generateRecommendation = (percentage) => {
  if (percentage >= 80) {
    return 'Você é um candidato muito forte para esta vaga. Recomenda-se aplicar imediatamente.';
  } else if (percentage >= 60) {
    return 'Você é um bom candidato. Sua experiência se alinha bem com os requisitos. Considere aplicar.';
  } else if (percentage >= 40) {
    return 'Você tem potencial, mas pode faltar algumas habilidades específicas. Considere desenvolver essas áreas antes de aplicar.';
  } else {
    return 'Esta vaga pode não ser a melhor escolha no momento. Considere focar em desenvolver as habilidades específicas solicitadas.';
  }
};

/**
 * Busca habilidades por termo
 */
export const searchSkills = (searchTerm) => {
  if (!searchTerm || searchTerm.trim().length === 0) {
    return [];
  }

  const term = searchTerm.toLowerCase();
  const results = [];

  Object.entries(skillsData.skills_by_chapter).forEach(([chapterId, skills]) => {
    const chapter = skillsData.chapters[chapterId];

    skills.forEach(skill => {
      const skillText = `${skill.id} ${skill.name}`.toLowerCase();
      const keywordMatch = skill.keywords.some(kw =>
        containsTerm(kw, term) || containsTerm(term, kw)
      );

      if (containsTerm(skillText, term) || keywordMatch) {
        results.push({
          ...skill,
          chapter: chapter,
          chapterId: chapterId
        });
      }
    });
  });

  return results;
};

/**
 * Busca projetos por termo
 */
export const searchProjects = (searchTerm) => {
  if (!searchTerm || searchTerm.trim().length === 0) {
    return [];
  }

  const term = searchTerm.toLowerCase();

  return projectsData.projects.filter(project =>
    project.name.toLowerCase().includes(term) ||
    project.company.toLowerCase().includes(term) ||
    project.description.toLowerCase().includes(term) ||
    project.keywords?.some(k => k.toLowerCase().includes(term))
  );
};

export default {
  analyzeJobDescription,
  searchSkills,
  searchProjects,
  extractJobKeywords,
  calculateCompatibilityScore
};
