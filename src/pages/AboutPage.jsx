import React, { useEffect } from 'react';
import { Mail, Phone, Linkedin, ExternalLink, Award, Briefcase, BookOpen } from 'lucide-react';
import personalInfo from '../data/personal-info.json';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Profile */}
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{personalInfo.name}</h1>
              <p className="text-2xl text-blue-600 font-semibold mb-4">{personalInfo.title}</p>
              <p className="text-lg text-gray-600 mb-6">{personalInfo.headline}</p>
              <p className="text-gray-700 leading-relaxed mb-6">{personalInfo.bio}</p>

              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <a href={`mailto:${personalInfo.contact.email}`} className="text-gray-700 hover:text-blue-600">
                    {personalInfo.contact.email}
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <a href={`tel:${personalInfo.contact.phone}`} className="text-gray-700 hover:text-blue-600">
                    {personalInfo.contact.phone}
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <Linkedin className="w-5 h-5 text-blue-600" />
                  <a href={personalInfo.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-600 flex items-center">
                    LinkedIn
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Location & Languages */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-2">Localização</h3>
                <p className="text-gray-600">{personalInfo.location}</p>
              </div>

              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4">Idiomas</h3>
                <div className="space-y-2">
                  {personalInfo.languages.map((lang, idx) => (
                    <div key={idx}>
                      <p className="text-gray-900 font-medium">{lang.language}</p>
                      <p className="text-sm text-gray-600">{lang.level}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-12">
            {/* Experience */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                <Briefcase className="w-8 h-8 text-blue-600 mr-3" />
                Experiência Profissional
              </h2>

              <div className="space-y-8">
                {personalInfo.experience.map((job, idx) => (
                  <div key={idx} className="border-l-4 border-blue-600 pl-6">
                    <h3 className="text-xl font-bold text-gray-900">{job.position}</h3>
                    <p className="text-blue-600 font-semibold">{job.company}</p>
                    <p className="text-sm text-gray-600 mb-3">{job.period} • {job.location}</p>
                    <p className="text-gray-700 mb-3">{job.description}</p>

                    {job.highlights && job.highlights.length > 0 && (
                      <ul className="space-y-2">
                        {job.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="text-gray-600 flex items-start">
                            <span className="text-blue-600 mr-2 font-bold">•</span>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                <BookOpen className="w-8 h-8 text-blue-600 mr-3" />
                Formação Acadêmica
              </h2>

              <div className="space-y-6">
                {personalInfo.education.map((edu, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-blue-600 font-semibold">{edu.field}</p>
                    <p className="text-gray-600">{edu.institution}</p>
                    <p className="text-sm text-gray-500 mt-2">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Skills */}
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Competências Principais</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Metodologias</h4>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.methodologies.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Ferramentas de Design</h4>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.designTools.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Pesquisa & UX</h4>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.research.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Liderança</h4>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.skills.leadership.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            {personalInfo.certifications && personalInfo.certifications.length > 0 && (
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Award className="w-5 h-5 text-blue-600 mr-2" />
                  Certificações
                </h3>
                <ul className="space-y-2">
                  {personalInfo.certifications.map((cert, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Awards */}
            {personalInfo.awards && personalInfo.awards.length > 0 && (
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Reconhecimentos</h3>
                <ul className="space-y-2">
                  {personalInfo.awards.map((award, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-yellow-500 mr-2">★</span>
                      {award}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA */}
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Vamos Conversar?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Estou aberto a novas oportunidades e desafios. Entre em contato!
              </p>
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="inline-block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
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
