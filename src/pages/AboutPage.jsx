import React, { useEffect } from 'react';
import { Mail, Phone, Linkedin, ExternalLink, Award, Briefcase, BookOpen } from 'lucide-react';
import personalInfo from '../data/personal-info.json';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="bg-noise" />

      {/* Hero Section */}
      <section className="relative z-10 py-16 border-b border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Profile */}
            <div className="md:col-span-2">
              <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">{personalInfo.name}</h1>
              <p className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 font-semibold mb-6">{personalInfo.title}</p>
              <p className="text-xl text-zinc-300 mb-8 font-light">{personalInfo.headline}</p>
              {(personalInfo.bioParagraphs || [personalInfo.bio]).map((paragraph, idx) => (
                <p key={idx} className="text-zinc-400 leading-relaxed mb-4 text-lg">{paragraph}</p>
              ))}

              {/* Contact Info */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center space-x-2 group">
                  <div className="p-2 bg-zinc-800 rounded-full group-hover:bg-indigo-600 transition-colors">
                    <Mail className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  </div>
                  <a href={`mailto:${personalInfo.contact.email}`} className="text-zinc-400 hover:text-white transition-colors">
                    {personalInfo.contact.email}
                  </a>
                </div>
                <div className="flex items-center space-x-2 group">
                  <div className="p-2 bg-zinc-800 rounded-full group-hover:bg-indigo-600 transition-colors">
                    <Phone className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  </div>
                  <a href={`tel:${personalInfo.contact.phone}`} className="text-zinc-400 hover:text-white transition-colors">
                    {personalInfo.contact.phone}
                  </a>
                </div>
                <div className="flex items-center space-x-2 group">
                  <div className="p-2 bg-zinc-800 rounded-full group-hover:bg-indigo-600 transition-colors">
                    <Linkedin className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  </div>
                  <a href={personalInfo.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors flex items-center">
                    LinkedIn
                    <ExternalLink className="w-3 h-3 ml-2 opacity-50 group-hover:opacity-100" />
                  </a>
                </div>
              </div>
            </div>

            {/* Location & Languages */}
            <div className="space-y-6 md:mt-4">
              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-zinc-800 backdrop-blur-md">
                <h3 className="font-bold text-zinc-100 mb-2 uppercase text-xs tracking-wider">Localização</h3>
                <p className="text-zinc-400">{personalInfo.location}</p>
              </div>

              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-zinc-800 backdrop-blur-md">
                <h3 className="font-bold text-zinc-100 mb-4 uppercase text-xs tracking-wider">Idiomas</h3>
                <div className="space-y-3">
                  {personalInfo.languages.map((lang, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-zinc-800/50 last:border-0 pb-2 last:pb-0">
                      <p className="text-zinc-300 font-medium">{lang.language}</p>
                      <p className="text-sm text-zinc-500">{lang.level}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      {personalInfo.metrics && personalInfo.metrics.length > 0 && (
        <section className="relative z-10 border-b border-zinc-800 bg-zinc-900/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {personalInfo.metrics.map((metric, idx) => (
                <div key={idx} className="text-center lg:text-left">
                  <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-1">
                    {metric.value}
                  </div>
                  <p className="text-zinc-200 font-semibold text-sm mb-1">{metric.label}</p>
                  <p className="text-zinc-500 text-xs leading-relaxed">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-16">
            {/* Experience */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
                <div className="p-2 bg-indigo-500/10 rounded-lg mr-4 text-indigo-400">
                  <Briefcase className="w-6 h-6" />
                </div>
                Experiência Profissional
              </h2>

              <div className="space-y-12">
                {personalInfo.experience.map((job, idx) => (
                  <div key={idx} className="relative pl-8 border-l border-zinc-800">
                    <div className="absolute -left-1.5 top-2 w-3 h-3 rounded-full bg-zinc-800 border-2 border-zinc-600"></div>
                    <h3 className="text-xl font-bold text-zinc-100">{job.position}</h3>
                    <p className="text-indigo-400 font-medium mb-1">{job.company}</p>
                    <p className="text-sm text-zinc-500 mb-4">{job.period} • {job.location}</p>
                    <p className="text-zinc-400 mb-4 leading-relaxed">{job.description}</p>

                    {job.highlights && job.highlights.length > 0 && (
                      <ul className="space-y-2 mt-4">
                        {job.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="text-zinc-500 text-sm flex items-start">
                            <span className="text-indigo-500 mr-3 mt-1 text-xs">●</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
                <div className="p-2 bg-purple-500/10 rounded-lg mr-4 text-purple-400">
                  <BookOpen className="w-6 h-6" />
                </div>
                Formação Acadêmica
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {personalInfo.education.map((edu, idx) => (
                  <div key={idx} className="bg-zinc-900/30 rounded-lg p-6 border border-zinc-800 hover:border-zinc-700 transition-colors">
                    <h3 className="text-lg font-bold text-zinc-100 mb-1">{edu.degree}</h3>
                    <p className="text-purple-400 font-medium text-sm mb-2">{edu.field}</p>
                    <p className="text-zinc-400 text-sm">{edu.institution}</p>
                    <p className="text-xs text-zinc-600 mt-2">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Skills */}
            <div className="bg-zinc-900/30 rounded-2xl p-6 border border-zinc-800 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white mb-6">Competências Principais</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Metodologias</h4>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.methodologies.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Ferramentas de Design</h4>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.designTools.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Pesquisa & UX</h4>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.research.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-green-500/10 text-green-300 border border-green-500/20 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Estratégia & Especialidades</h4>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.leadership.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-orange-500/10 text-orange-300 border border-orange-500/20 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            {personalInfo.certifications && personalInfo.certifications.length > 0 && (
              <div className="bg-zinc-900/30 rounded-2xl p-6 border border-zinc-800 backdrop-blur-sm">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                  <Award className="w-5 h-5 text-indigo-500 mr-2" />
                  Certificações
                </h3>
                <ul className="space-y-3">
                  {personalInfo.certifications.map((cert, idx) => (
                    <li key={idx} className="text-sm text-zinc-400 flex items-start">
                      <span className="text-indigo-500 mr-2 mt-0.5">✓</span>
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Awards */}
            {personalInfo.awards && personalInfo.awards.length > 0 && (
              <div className="bg-zinc-900/30 rounded-2xl p-6 border border-zinc-800 backdrop-blur-sm">
                <h3 className="text-lg font-bold text-white mb-4">Reconhecimentos</h3>
                <ul className="space-y-3">
                  {personalInfo.awards.map((award, idx) => (
                    <li key={idx} className="text-sm text-zinc-400 flex items-start">
                      <span className="text-yellow-500 mr-2 mt-0.5">★</span>
                      {award}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA */}
            <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-2xl p-6 border border-indigo-500/30">
              <h3 className="text-lg font-bold text-white mb-2">Vamos Conversar?</h3>
              <p className="text-indigo-200 text-sm mb-6">
                Estou aberto a novas oportunidades e desafios. Entre em contato!
              </p>
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="inline-block w-full text-center bg-white text-indigo-900 hover:bg-indigo-50 py-3 rounded-lg transition-colors font-bold shadow-lg shadow-indigo-900/50"
              >
                Enviar Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
