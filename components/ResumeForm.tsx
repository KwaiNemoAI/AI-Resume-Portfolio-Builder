
import React, { useState } from 'react';
import type { ResumeData, PersonalInfo, Experience, Education, Project, Section } from '../types';
import { AIAssistButton } from './AIAssistButton';
import { PlusIcon } from './icons/PlusIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ResumeFormProps {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
}

const SectionButton: React.FC<{ label: string; sectionName: Section; activeSection: Section; onClick: (section: Section) => void; }> = ({ label, sectionName, activeSection, onClick }) => (
    <button
        onClick={() => onClick(sectionName)}
        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeSection === sectionName ? 'bg-indigo-600 text-white' : 'bg-slate-700 hover:bg-slate-600 text-slate-300'}`}
    >
        {label}
    </button>
);


const ResumeForm: React.FC<ResumeFormProps> = ({ resumeData, setResumeData }) => {
  const [activeSection, setActiveSection] = useState<Section>('personal');
  const { personalInfo, experience, education, skills, projects } = resumeData;

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setResumeData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }));
  };
  
  const handleSummaryUpdate = (newSummary: string) => {
    setResumeData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, summary: newSummary } }));
  };

  const handleExperienceChange = (id: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [name]: value } : exp)
    }));
  };
  
  const handleExperienceDescriptionUpdate = (id: string, newDescription: string) => {
    setResumeData(prev => ({
        ...prev,
        experience: prev.experience.map(exp => exp.id === id ? { ...exp, description: newDescription } : exp)
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, { id: crypto.randomUUID(), company: '', title: '', startDate: '', endDate: '', description: '' }]
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData(prev => ({ ...prev, experience: prev.experience.filter(exp => exp.id !== id) }));
  };

  const handleEducationChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [name]: value } : edu)
    }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, { id: crypto.randomUUID(), institution: '', degree: '', startDate: '', endDate: '' }]
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData(prev => ({ ...prev, education: prev.education.filter(edu => edu.id !== id) }));
  };

    const handleSkillsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setResumeData(prev => ({...prev, skills: e.target.value.split(',').map(skill => skill.trim())}));
    };

    const handleProjectChange = (id: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setResumeData(prev => ({
            ...prev,
            projects: prev.projects.map(proj => proj.id === id ? { ...proj, [name]: value } : proj)
        }));
    };
    
    const handleProjectDescriptionUpdate = (id: string, newDescription: string) => {
        setResumeData(prev => ({
            ...prev,
            projects: prev.projects.map(proj => proj.id === id ? { ...proj, description: newDescription } : proj)
        }));
    };

    const addProject = () => {
        setResumeData(prev => ({
            ...prev,
            projects: [...prev.projects, { id: crypto.randomUUID(), name: '', description: '', url: '' }]
        }));
    };

    const removeProject = (id: string) => {
        setResumeData(prev => ({ ...prev, projects: prev.projects.filter(proj => proj.id !== id) }));
    };


  const sections: { name: Section, label: string }[] = [
      { name: 'personal', label: 'Personal Info' },
      { name: 'experience', label: 'Experience' },
      { name: 'education', label: 'Education' },
      { name: 'skills', label: 'Skills' },
      { name: 'projects', label: 'Projects' },
  ];

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
      <nav className="flex flex-wrap gap-2 mb-6">
        {sections.map(sec => (
            <SectionButton key={sec.name} label={sec.label} sectionName={sec.name} activeSection={activeSection} onClick={setActiveSection} />
        ))}
      </nav>

      <div className="space-y-6">
        {activeSection === 'personal' && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" name="name" value={personalInfo.name} onChange={handlePersonalInfoChange} placeholder="Full Name" className="input-field" />
              <input type="text" name="title" value={personalInfo.title} onChange={handlePersonalInfoChange} placeholder="Title" className="input-field" />
              <input type="email" name="email" value={personalInfo.email} onChange={handlePersonalInfoChange} placeholder="Email" className="input-field" />
              <input type="tel" name="phone" value={personalInfo.phone} onChange={handlePersonalInfoChange} placeholder="Phone" className="input-field" />
              <input type="text" name="location" value={personalInfo.location} onChange={handlePersonalInfoChange} placeholder="Location" className="input-field" />
              <input type="text" name="linkedin" value={personalInfo.linkedin} onChange={handlePersonalInfoChange} placeholder="LinkedIn URL" className="input-field" />
              <input type="text" name="github" value={personalInfo.github} onChange={handlePersonalInfoChange} placeholder="GitHub URL" className="input-field md:col-span-2" />
            </div>
            <div className="relative">
                <textarea name="summary" value={personalInfo.summary} onChange={handlePersonalInfoChange} placeholder="Professional Summary" className="input-field h-32 w-full" />
                <AIAssistButton 
                    currentText={personalInfo.summary}
                    onComplete={handleSummaryUpdate}
                    prompt="Rewrite the following professional summary for a resume, making it more impactful and concise. Focus on key achievements and skills."
                    className="absolute top-2 right-2"
                />
            </div>
          </div>
        )}

        {activeSection === 'experience' && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Work Experience</h2>
            {experience.map((exp, index) => (
              <div key={exp.id} className="bg-slate-700/50 p-4 rounded-lg space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="font-semibold">Experience #{index+1}</h3>
                    <button onClick={() => removeExperience(exp.id)} className="text-red-400 hover:text-red-300"><TrashIcon /></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="title" value={exp.title} onChange={(e) => handleExperienceChange(exp.id, e)} placeholder="Job Title" className="input-field" />
                  <input type="text" name="company" value={exp.company} onChange={(e) => handleExperienceChange(exp.id, e)} placeholder="Company" className="input-field" />
                  <input type="month" name="startDate" value={exp.startDate} onChange={(e) => handleExperienceChange(exp.id, e)} placeholder="Start Date" className="input-field" />
                  <input type="text" name="endDate" value={exp.endDate} onChange={(e) => handleExperienceChange(exp.id, e)} placeholder="End Date or 'Present'" className="input-field" />
                </div>
                <div className="relative">
                    <textarea name="description" value={exp.description} onChange={(e) => handleExperienceChange(exp.id, e)} placeholder="Describe your responsibilities and achievements..." className="input-field h-40 w-full" />
                    <AIAssistButton
                        currentText={exp.description}
                        onComplete={(newText) => handleExperienceDescriptionUpdate(exp.id, newText)}
                        prompt="Rewrite these bullet points or paragraph into professional resume achievement statements. Use action verbs and quantify results where possible."
                        className="absolute top-2 right-2"
                    />
                </div>
              </div>
            ))}
            <button onClick={addExperience} className="flex items-center gap-2 px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-lg transition-colors"><PlusIcon /> Add Experience</button>
          </div>
        )}

        {activeSection === 'education' && (
          <div className="space-y-4 animate-fade-in">
             <h2 className="text-2xl font-bold text-white">Education</h2>
            {education.map((edu, index) => (
              <div key={edu.id} className="bg-slate-700/50 p-4 rounded-lg space-y-4">
                 <div className="flex justify-between items-center">
                    <h3 className="font-semibold">Education #{index+1}</h3>
                    <button onClick={() => removeEducation(edu.id)} className="text-red-400 hover:text-red-300"><TrashIcon /></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" name="institution" value={edu.institution} onChange={e => handleEducationChange(edu.id, e)} placeholder="Institution" className="input-field" />
                    <input type="text" name="degree" value={edu.degree} onChange={e => handleEducationChange(edu.id, e)} placeholder="Degree" className="input-field" />
                    <input type="month" name="startDate" value={edu.startDate} onChange={e => handleEducationChange(edu.id, e)} className="input-field" />
                    <input type="month" name="endDate" value={edu.endDate} onChange={e => handleEducationChange(edu.id, e)} className="input-field" />
                </div>
              </div>
            ))}
            <button onClick={addEducation} className="flex items-center gap-2 px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-lg transition-colors"><PlusIcon /> Add Education</button>
          </div>
        )}
        
        {activeSection === 'skills' && (
            <div className="space-y-4 animate-fade-in">
                <h2 className="text-2xl font-bold text-white">Skills</h2>
                <p className="text-slate-400 text-sm">Enter your skills separated by commas.</p>
                <textarea 
                    value={skills.join(', ')} 
                    onChange={handleSkillsChange}
                    placeholder="e.g., React, TypeScript, Project Management" 
                    className="input-field h-32 w-full"
                />
            </div>
        )}
        
        {activeSection === 'projects' && (
            <div className="space-y-4 animate-fade-in">
                <h2 className="text-2xl font-bold text-white">Projects</h2>
                {projects.map((proj, index) => (
                    <div key={proj.id} className="bg-slate-700/50 p-4 rounded-lg space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-semibold">Project #{index+1}</h3>
                            <button onClick={() => removeProject(proj.id)} className="text-red-400 hover:text-red-300"><TrashIcon /></button>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                           <input type="text" name="name" value={proj.name} onChange={e => handleProjectChange(proj.id, e)} placeholder="Project Name" className="input-field" />
                           <input type="text" name="url" value={proj.url} onChange={e => handleProjectChange(proj.id, e)} placeholder="Project URL" className="input-field" />
                        </div>
                         <div className="relative">
                            <textarea name="description" value={proj.description} onChange={e => handleProjectChange(proj.id, e)} placeholder="Describe your project..." className="input-field h-32 w-full" />
                            <AIAssistButton
                                currentText={proj.description}
                                onComplete={(newText) => handleProjectDescriptionUpdate(proj.id, newText)}
                                prompt="Rewrite this project description for a portfolio. Focus on the technologies used, the problem solved, and the outcome."
                                className="absolute top-2 right-2"
                            />
                        </div>
                    </div>
                ))}
                <button onClick={addProject} className="flex items-center gap-2 px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-lg transition-colors"><PlusIcon /> Add Project</button>
            </div>
        )}

      </div>
       <style jsx>{`
            .input-field {
                background-color: rgb(51 65 85 / 1);
                border: 1px solid #475569;
                color: #e2e8f0;
                border-radius: 0.5rem;
                padding: 0.75rem 1rem;
                width: 100%;
                transition: border-color 0.2s, box-shadow 0.2s;
            }
            .input-field:focus {
                outline: none;
                border-color: #4f46e5;
                box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.5);
            }
            .animate-fade-in {
                animation: fadeIn 0.5s ease-in-out;
            }
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `}</style>
    </div>
  );
};

export default ResumeForm;
