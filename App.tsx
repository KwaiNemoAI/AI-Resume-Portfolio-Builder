
import React, { useState } from 'react';
import { ResumeData } from './types';
import Header from './components/Header';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';

const initialResumeData: ResumeData = {
  personalInfo: {
    name: 'Your Name',
    title: 'Your Title (e.g., Senior Frontend Engineer)',
    email: 'your.email@example.com',
    phone: '(123) 456-7890',
    location: 'City, State',
    linkedin: 'linkedin.com/in/yourprofile',
    github: 'github.com/yourusername',
    summary: 'A brief professional summary about yourself. Highlight your key skills and career goals. Click the ✨ button to let AI enhance this summary for you.',
  },
  experience: [
    {
      id: crypto.randomUUID(),
      company: 'Awesome Tech Inc.',
      title: 'Software Engineer',
      startDate: '2020-01',
      endDate: 'Present',
      description: '- Developed and maintained web applications using React and TypeScript.\n- Collaborated with cross-functional teams to deliver high-quality software.\n- Use the ✨ button to transform your bullet points into a compelling narrative.',
    },
  ],
  education: [
    {
      id: crypto.randomUUID(),
      institution: 'University of Technology',
      degree: 'B.S. in Computer Science',
      startDate: '2016-09',
      endDate: '2020-05',
    },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Gemini API', 'UI/UX Design'],
  projects: [
    {
      id: crypto.randomUUID(),
      name: 'AI Resume Builder',
      description: 'A web application that uses AI to help users create professional resumes. Let AI help you write a great project description!',
      url: 'github.com/yourusername/resume-builder',
    },
  ],
};

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <Header onPrint={handlePrint} />
      <main className="container mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="no-print">
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        </div>
        <div className="lg:sticky lg:top-8">
            <p className="text-center text-slate-400 mb-4 lg:hidden no-print">Scroll down to see preview</p>
            <ResumePreview resumeData={resumeData} />
        </div>
      </main>
    </div>
  );
};

export default App;
