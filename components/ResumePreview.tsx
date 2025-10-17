
import React from 'react';
import type { ResumeData } from '../types';

interface ResumePreviewProps {
  resumeData: ResumeData;
}

const ResumePreview = React.forwardRef<HTMLDivElement, ResumePreviewProps>(({ resumeData }, ref) => {
    const { personalInfo, experience, education, skills, projects } = resumeData;

    return (
        <div id="resume-preview" ref={ref} className="bg-white text-gray-800 p-8 rounded-lg shadow-2xl w-full aspect-[8.5/11] max-w-4xl mx-auto transform scale-90 lg:scale-100 origin-top">
            <header className="text-center mb-8 border-b-2 border-gray-300 pb-4">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900">{personalInfo.name || 'Your Name'}</h1>
                <h2 className="text-xl font-semibold text-indigo-600 mt-1">{personalInfo.title || 'Your Title'}</h2>
                <div className="flex justify-center gap-6 text-sm text-gray-600 mt-4">
                    <span>{personalInfo.email}</span>
                    <span>{personalInfo.phone}</span>
                    <span>{personalInfo.location}</span>
                </div>
                 <div className="flex justify-center gap-6 text-sm text-indigo-600 mt-2">
                    {personalInfo.linkedin && <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer">{personalInfo.linkedin}</a>}
                    {personalInfo.github && <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer">{personalInfo.github}</a>}
                </div>
            </header>

            <main className="space-y-6">
                <section>
                    <h3 className="section-title">Summary</h3>
                    <p className="text-sm text-gray-700">{personalInfo.summary}</p>
                </section>

                <section>
                    <h3 className="section-title">Experience</h3>
                    <div className="space-y-4">
                        {experience.map(exp => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold text-md">{exp.title}</h4>
                                    <span className="text-xs font-mono text-gray-500">{exp.startDate} - {exp.endDate}</span>
                                </div>
                                <h5 className="font-semibold text-indigo-700 text-sm">{exp.company}</h5>
                                <ul className="list-disc list-inside text-sm text-gray-700 mt-1 space-y-1">
                                    {exp.description.split('\n').filter(line => line.trim()).map((line, i) => (
                                        <li key={i}>{line.replace(/^-/, '').trim()}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>
                
                <section>
                    <h3 className="section-title">Projects</h3>
                    <div className="space-y-4">
                        {projects.map(proj => (
                            <div key={proj.id}>
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold text-md">{proj.name}</h4>
                                    {proj.url && <a href={`https://${proj.url}`} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-indigo-600 hover:underline">{proj.url}</a>}
                                </div>
                                <p className="text-sm text-gray-700 mt-1">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="grid grid-cols-2 gap-x-8">
                    <section>
                        <h3 className="section-title">Education</h3>
                        <div className="space-y-2">
                            {education.map(edu => (
                                <div key={edu.id}>
                                    <h4 className="font-bold text-md">{edu.institution}</h4>
                                    <p className="text-sm text-gray-700">{edu.degree}</p>
                                    <p className="text-xs font-mono text-gray-500">{edu.startDate} - {edu.endDate}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                    
                    <section>
                        <h3 className="section-title">Skills</h3>
                         <div className="flex flex-wrap gap-2">
                            {skills.filter(s => s).map(skill => (
                                <span key={skill} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-1 rounded-full">{skill}</span>
                            ))}
                        </div>
                    </section>
                </div>

            </main>
             <style jsx>{`
                .section-title {
                    font-size: 1.125rem;
                    font-weight: 700;
                    color: #111827;
                    border-bottom: 2px solid #a5b4fc;
                    padding-bottom: 0.25rem;
                    margin-bottom: 0.75rem;
                }
            `}</style>
        </div>
    );
});

ResumePreview.displayName = 'ResumePreview';
export default ResumePreview;
