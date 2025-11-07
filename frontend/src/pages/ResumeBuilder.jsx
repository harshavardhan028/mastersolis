import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Toast } from '../components/ui/Toast';
import ResumePreview from '../components/resume/ResumePreview';
import { listItem, MOTION } from '../lib/motion';
import {
  createEmptyResume,
  createExperienceEntry,
  createEducationEntry,
  createProjectEntry,
  createCertificationEntry,
  saveToLocalStorage,
  loadFromLocalStorage,
  clearLocalStorage,
  validateResume,
  exportToPDF,
  AUTOSAVE_INTERVAL,
} from '../lib/resumeUtils';

export const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState(createEmptyResume());
  const [template, setTemplate] = useState('minimal');
  const [toast, setToast] = useState(null);
  const [saveStatus, setSaveStatus] = useState('saved'); // saved, saving, error
  const [pdfStatus, setPdfStatus] = useState('idle'); // idle, preparing, success, error
  const [validationErrors, setValidationErrors] = useState([]);
  
  const previewRef = useRef(null);
  const autosaveTimerRef = useRef(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadFromLocalStorage();
    if (saved) {
      setResumeData(saved);
      setToast({ type: 'info', message: 'Draft loaded from localStorage' });
    }
  }, []);

  // Autosave function
  const autosave = useCallback(() => {
    setSaveStatus('saving');
    const success = saveToLocalStorage(resumeData);
    setSaveStatus(success ? 'saved' : 'error');
  }, [resumeData]);

  // Autosave on data change (debounced)
  useEffect(() => {
    if (autosaveTimerRef.current) {
      clearTimeout(autosaveTimerRef.current);
    }
    
    autosaveTimerRef.current = setTimeout(() => {
      autosave();
    }, AUTOSAVE_INTERVAL);

    return () => {
      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current);
      }
    };
  }, [resumeData, autosave]);

  // Save on unload
  useEffect(() => {
    const handleUnload = () => {
      saveToLocalStorage(resumeData);
    };

    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, [resumeData]);

  // Update personal info
  const updatePersonal = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  // Update summary
  const updateSummary = (value) => {
    setResumeData(prev => ({ ...prev, summary: value }));
  };

  // Update skills
  const updateSkills = (value) => {
    setResumeData(prev => ({ ...prev, skills: value }));
  };

  // Add experience
  const addExperience = () => {
    if (resumeData.experience.length >= 10) {
      setToast({ type: 'error', message: 'Maximum 10 experience entries allowed' });
      return;
    }
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, createExperienceEntry()]
    }));
  };

  // Update experience
  const updateExperience = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  // Remove experience
  const removeExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  // Add education
  const addEducation = () => {
    if (resumeData.education.length >= 6) {
      setToast({ type: 'error', message: 'Maximum 6 education entries allowed' });
      return;
    }
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, createEducationEntry()]
    }));
  };

  // Update education
  const updateEducation = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  // Remove education
  const removeEducation = (id) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  // Add project
  const addProject = () => {
    if (resumeData.projects.length >= 10) {
      setToast({ type: 'error', message: 'Maximum 10 projects allowed' });
      return;
    }
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, createProjectEntry()]
    }));
  };

  // Update project
  const updateProject = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(proj =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    }));
  };

  // Remove project
  const removeProject = (id) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  };

  // Add certification
  const addCertification = () => {
    setResumeData(prev => ({
      ...prev,
      certifications: [...prev.certifications, createCertificationEntry()]
    }));
  };

  // Update certification
  const updateCertification = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.map(cert =>
        cert.id === id ? { ...cert, [field]: value } : cert
      )
    }));
  };

  // Remove certification
  const removeCertification = (id) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(cert => cert.id !== id)
    }));
  };

  // Download PDF
  const handleDownloadPDF = async () => {
    // Validate first
    const errors = validateResume(resumeData);
    if (errors.length > 0) {
      setValidationErrors(errors);
      setToast({ type: 'error', message: `Please fix errors: ${errors.join(', ')}` });
      return;
    }

    setPdfStatus('preparing');
    
    try {
      const result = await exportToPDF(previewRef.current, `${resumeData.personal.name.replace(/\s+/g, '_')}_Resume.pdf`);
      
      if (result.success) {
        setPdfStatus('success');
        setToast({ type: 'success', message: 'PDF downloaded successfully!' });
        setTimeout(() => setPdfStatus('idle'), 3000);
      } else {
        setPdfStatus('error');
        setToast({ 
          type: 'error', 
          message: `PDF generation failed: ${result.error}. Try again or download as HTML.` 
        });
      }
    } catch (error) {
      setPdfStatus('error');
      setToast({ 
        type: 'error', 
        message: 'PDF generation failed. Please ensure all fields are filled correctly.' 
      });
    }
  };

  // Clear draft
  const handleClearDraft = () => {
    if (window.confirm('Are you sure you want to clear the current draft? This cannot be undone.')) {
      clearLocalStorage();
      setResumeData(createEmptyResume());
      setToast({ type: 'info', message: 'Draft cleared' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="w-full max-w-none px-0 mx-auto">
        {/* Header */}
        <header className="text-center py-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Resume Builder</h1>
          <p className="mt-3 text-lg text-slate-600">
            Create an ATS-friendly resume with live preview and download as PDF
          </p>
          {/* Save status indicator */}
          <div className="mt-2 text-sm">
            {saveStatus === 'saving' && <span className="text-blue-600">💾 Saving draft...</span>}
            {saveStatus === 'saved' && <span className="text-green-600">✓ Draft saved</span>}
            {saveStatus === 'error' && <span className="text-red-600">⚠ Save failed</span>}
          </div>
        </header>

        <section className="max-w-7xl mx-auto px-6 pb-12">
          {/* Validation errors */}
          {validationErrors.length > 0 && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <h3 className="font-semibold text-red-900 mb-2">Please fix the following errors:</h3>
              <ul className="list-disc list-inside text-red-700 text-sm">
                {validationErrors.map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-8">
              <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-8 space-y-6">
              {/* Template selector */}
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Choose Template</h2>
              <p className="text-sm text-gray-600 mb-4">Select a template style for your resume</p>
              <div className="flex gap-4">
                <button
                  onClick={() => setTemplate('minimal')}
                  className={`px-4 py-2 rounded-lg border-2 transition ${
                    template === 'minimal'
                      ? 'border-primary-600 bg-primary-50 text-primary-700 font-semibold'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  Minimal
                </button>
                <button
                  onClick={() => setTemplate('professional')}
                  className={`px-4 py-2 rounded-lg border-2 transition ${
                    template === 'professional'
                      ? 'border-primary-600 bg-primary-50 text-primary-700 font-semibold'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  Professional
                </button>
              </div>
              </div>

              {/* Personal Information */}
              <div className="border-t border-gray-100 pt-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h2>
              <div className="space-y-4">
                <Input
                  label="Full Name *"
                  id="name"
                  value={resumeData.personal.name}
                  onChange={(e) => updatePersonal('name', e.target.value)}
                  required
                  placeholder="John Doe"
                />
                <Input
                  label="Email *"
                  id="email"
                  type="email"
                  value={resumeData.personal.email}
                  onChange={(e) => updatePersonal('email', e.target.value)}
                  required
                  placeholder="john.doe@example.com"
                />
                <Input
                  label="Phone"
                  id="phone"
                  value={resumeData.personal.phone}
                  onChange={(e) => updatePersonal('phone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                />
                <Input
                  label="Location"
                  id="location"
                  value={resumeData.personal.location}
                  onChange={(e) => updatePersonal('location', e.target.value)}
                  placeholder="City, State/Country"
                />
                <Input
                  label="LinkedIn URL"
                  id="linkedin"
                  value={resumeData.personal.linkedin}
                  onChange={(e) => updatePersonal('linkedin', e.target.value)}
                  placeholder="https://linkedin.com/in/johndoe"
                />
                <Input
                  label="GitHub URL"
                  id="github"
                  value={resumeData.personal.github}
                  onChange={(e) => updatePersonal('github', e.target.value)}
                  placeholder="https://github.com/johndoe"
                />
                <Input
                  label="Website/Portfolio"
                  id="website"
                  value={resumeData.personal.website}
                  onChange={(e) => updatePersonal('website', e.target.value)}
                  placeholder="https://johndoe.com"
                />
              </div>
              </div>

              {/* Professional Summary */}
              <div className="border-t border-gray-100 pt-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Professional Summary</h2>
              <p className="text-sm text-gray-600 mb-4">Brief overview of your professional background (optional)</p>
              <Textarea
                label="Summary"
                id="summary"
                value={resumeData.summary}
                onChange={(e) => updateSummary(e.target.value)}
                rows={4}
                placeholder="Brief professional summary (2-3 sentences)"
              />
              </div>

              {/* Experience */}
              <div className="border-t border-gray-100 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium text-gray-900">Experience</h2>
                <Button
                  onClick={addExperience}
                  className="text-sm"
                  disabled={resumeData.experience.length >= 10}
                >
                  + Add Experience
                </Button>
              </div>
              <AnimatePresence mode="popLayout">
              {resumeData.experience.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  {...listItem}
                  layout
                  className="space-y-3 overflow-hidden"
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-gray-700">Entry {idx + 1}</h3>
                    <button
                      onClick={() => removeExperience(exp.id)}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                      aria-label={`Remove experience entry ${idx + 1}`}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="space-y-3">
                    <Input
                      label="Job Title"
                      id={`exp-title-${exp.id}`}
                      value={exp.title}
                      onChange={(e) => updateExperience(exp.id, 'title', e.target.value)}
                      placeholder="Senior Software Engineer"
                    />
                    <Input
                      label="Company"
                      id={`exp-company-${exp.id}`}
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      placeholder="Tech Corp Inc."
                    />
                    <Input
                      label="Location"
                      id={`exp-location-${exp.id}`}
                      value={exp.location}
                      onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                      placeholder="San Francisco, CA"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        label="Start Date"
                        id={`exp-start-${exp.id}`}
                        value={exp.startDate}
                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                        placeholder="Jan 2020"
                      />
                      <Input
                        label="End Date"
                        id={`exp-end-${exp.id}`}
                        value={exp.endDate}
                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                        placeholder="Dec 2022"
                        disabled={exp.current}
                      />
                    </div>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm text-gray-700">Currently working here</span>
                    </label>
                    <Textarea
                      label="Description"
                      id={`exp-desc-${exp.id}`}
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                      rows={3}
                      placeholder="• Developed and maintained web applications&#10;• Led team of 5 engineers&#10;• Improved performance by 40%"
                    />
                  </div>
                </motion.div>
              ))}
              </AnimatePresence>
              {resumeData.experience.length === 0 && (
                <p className="text-gray-500 text-sm">No experience added yet. Click "Add Experience" to start.</p>
              )}
              </div>

              {/* Education */}
              <div className="border-t border-gray-100 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium text-gray-900">Education</h2>
                <Button
                  onClick={addEducation}
                  className="text-sm"
                  disabled={resumeData.education.length >= 6}
                >
                  + Add Education
                </Button>
              </div>
              <AnimatePresence mode="popLayout">
              {resumeData.education.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  {...listItem}
                  layout
                  className="space-y-3 overflow-hidden"
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-gray-700">Entry {idx + 1}</h3>
                    <button
                      onClick={() => removeEducation(edu.id)}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                      aria-label={`Remove education entry ${idx + 1}`}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="space-y-3">
                    <Input
                      label="Degree"
                      id={`edu-degree-${edu.id}`}
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      placeholder="Bachelor of Science in Computer Science"
                    />
                    <Input
                      label="Institution"
                      id={`edu-institution-${edu.id}`}
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      placeholder="University Name"
                    />
                    <Input
                      label="Location"
                      id={`edu-location-${edu.id}`}
                      value={edu.location}
                      onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                      placeholder="City, State"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        label="Graduation Date"
                        id={`edu-grad-${edu.id}`}
                        value={edu.graduationDate}
                        onChange={(e) => updateEducation(edu.id, 'graduationDate', e.target.value)}
                        placeholder="May 2020"
                      />
                      <Input
                        label="GPA (optional)"
                        id={`edu-gpa-${edu.id}`}
                        value={edu.gpa}
                        onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                        placeholder="3.8/4.0"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
              </AnimatePresence>
              {resumeData.education.length === 0 && (
                <p className="text-gray-500 text-sm">No education added yet. Click "Add Education" to start.</p>
              )}
              </div>

              {/* Skills */}
              <div className="border-t border-gray-100 pt-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Skills</h2>
              <p className="text-sm text-gray-600 mb-4">List your technical and professional skills</p>
              <Textarea
                label="Skills (comma-separated)"
                id="skills"
                value={resumeData.skills}
                onChange={(e) => updateSkills(e.target.value)}
                rows={3}
                placeholder="JavaScript, React, Node.js, Python, SQL, Git, AWS"
              />
              </div>

              {/* Projects */}
              <div className="border-t border-gray-100 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium text-gray-900">Projects</h2>
                <Button
                  onClick={addProject}
                  className="text-sm"
                  disabled={resumeData.projects.length >= 10}
                >
                  + Add Project
                </Button>
              </div>
              <AnimatePresence mode="popLayout">
                {resumeData.projects.map((proj, idx) => (
                  <motion.div
                    key={proj.id}
                    {...listItem}
                    layout
                    className="border border-gray-200 rounded-lg p-4 overflow-hidden"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-gray-700">Project {idx + 1}</h3>
                      <button
                        onClick={() => removeProject(proj.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                        aria-label={`Remove project ${idx + 1}`}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="space-y-3">
                      <Input
                        label="Project Name"
                        id={`proj-name-${proj.id}`}
                        value={proj.name}
                        onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                        placeholder="E-commerce Platform"
                      />
                      <Input
                        label="URL (optional)"
                        id={`proj-url-${proj.id}`}
                        value={proj.url}
                        onChange={(e) => updateProject(proj.id, 'url', e.target.value)}
                        placeholder="https://github.com/user/project"
                      />
                      <Input
                        label="Technologies"
                        id={`proj-tech-${proj.id}`}
                        value={proj.technologies}
                        onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)}
                        placeholder="React, Node.js, MongoDB"
                      />
                      <Textarea
                        label="Description"
                        id={`proj-desc-${proj.id}`}
                        value={proj.description}
                        onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                        rows={2}
                        placeholder="Brief description of the project"
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
                {resumeData.projects.length === 0 && (
                  <p className="text-gray-500 text-sm">No projects added yet. Click "Add Project" to start.</p>
                )}
              </div>

              {/* Certifications */}
              <div className="border-t border-gray-100 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium text-gray-900">Certifications</h2>
                <Button
                  onClick={addCertification}
                  className="text-sm"
                >
                  + Add Certification
                </Button>
              </div>
              <AnimatePresence mode="popLayout">
                {resumeData.certifications.map((cert, idx) => (
                  <motion.div
                    key={cert.id}
                    {...listItem}
                    layout
                    className="border border-gray-200 rounded-lg p-4 overflow-hidden"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-gray-700">Certification {idx + 1}</h3>
                      <button
                        onClick={() => removeCertification(cert.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                        aria-label={`Remove certification ${idx + 1}`}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="space-y-3">
                      <Input
                        label="Certification Name"
                        id={`cert-name-${cert.id}`}
                        value={cert.name}
                        onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                        placeholder="AWS Certified Solutions Architect"
                      />
                      <Input
                        label="Issuer"
                        id={`cert-issuer-${cert.id}`}
                        value={cert.issuer}
                        onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                        placeholder="Amazon Web Services"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          label="Date Issued"
                          id={`cert-date-${cert.id}`}
                          value={cert.date}
                          onChange={(e) => updateCertification(cert.id, 'date', e.target.value)}
                          placeholder="Jan 2023"
                        />
                        <Input
                          label="Credential URL"
                          id={`cert-url-${cert.id}`}
                          value={cert.url}
                          onChange={(e) => updateCertification(cert.id, 'url', e.target.value)}
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
                {resumeData.certifications.length === 0 && (
                  <p className="text-gray-500 text-sm">No certifications added yet. Click "Add Certification" to start.</p>
                )}
              </div>

              {/* Actions */}
              <div className="border-t border-gray-100 pt-6">
              <div className="flex flex-col gap-3">
                <Button
                  onClick={handleDownloadPDF}
                  disabled={pdfStatus === 'preparing'}
                  className="w-full"
                >
                  {pdfStatus === 'preparing' && '⏳ Preparing PDF...'}
                  {pdfStatus === 'success' && '✓ PDF Downloaded!'}
                  {pdfStatus === 'error' && '⚠ Download Failed - Retry'}
                  {pdfStatus === 'idle' && '📥 Download PDF'}
                </Button>
                <Button
                  onClick={handleClearDraft}
                  className="w-full bg-gray-600 hover:bg-gray-700"
                >
                  🗑 Clear Draft
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                Draft auto-saves every 12 seconds and on page unload.
              </p>
              </div>
              </div>
            </div>

            {/* Preview Section */}
            <aside className="lg:col-span-4">
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 sticky top-24" style={{ minHeight: '68vh' }}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-slate-800">Live Preview</h3>
                  <span className="text-xs text-slate-500">Updates in real-time</span>
                </div>
                <div className="overflow-auto" style={{ maxHeight: '70vh' }}>
                  <ResumePreview ref={previewRef} data={resumeData} template={template} />
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      {/* Toast */}
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default ResumeBuilder;
