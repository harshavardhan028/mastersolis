import { useEffect, useState, useRef } from 'react';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';
import { publicApi, analytics } from '../../lib/api';
import { loadFromLocalStorage, generateHTML, generatePDFBlob } from '../../lib/resumeUtils';
import ResumePreview from '../../components/resume/ResumePreview';

export const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [useGeneratedResume, setUseGeneratedResume] = useState(false);
  const [hasBuilderData, setHasBuilderData] = useState(false);
  const [generatingPDF, setGeneratingPDF] = useState(false);
  
  const hiddenPreviewRef = useRef(null);

  useEffect(() => {
    analytics.trackEvent('page_view', '/careers');
    
    // Check if resume builder data exists
    const builderData = loadFromLocalStorage();
    if (builderData && builderData.personal.name && builderData.personal.email) {
      setHasBuilderData(true);
    }
    
    publicApi.getJobs()
      .then(res => {
        setJobs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const data = new FormData();
    data.append('jobId', selectedJob._id);
    data.append('name', formData.name);
    data.append('email', formData.email);
    
    // Handle resume attachment
    if (useGeneratedResume && hasBuilderData) {
      try {
        setGeneratingPDF(true);
        const builderData = loadFromLocalStorage();
        
        // Create a temporary preview element
        const tempDiv = document.createElement('div');
        tempDiv.style.position = 'absolute';
        tempDiv.style.left = '-9999px';
        tempDiv.innerHTML = generateHTML(builderData, 'minimal');
        document.body.appendChild(tempDiv);
        
        // Generate PDF blob
        const result = await generatePDFBlob(tempDiv);
        document.body.removeChild(tempDiv);
        
        if (result.success && result.blob) {
          data.append('resume', result.blob, `${builderData.personal.name.replace(/\s+/g, '_')}_Resume.pdf`);
        } else {
          throw new Error(result.error || 'PDF generation failed');
        }
      } catch (pdfError) {
        console.error('PDF generation error:', pdfError);
        setToast({ type: 'error', message: 'Failed to generate resume PDF. Please upload a file instead.' });
        setSubmitting(false);
        setGeneratingPDF(false);
        return;
      } finally {
        setGeneratingPDF(false);
      }
    } else if (resumeFile) {
      data.append('resume', resumeFile);
    }

    try {
      const response = await publicApi.submitApplication(data);
      
      // Check for successful response (200 status and ok field)
      if (response.status === 200 && response.data && response.data.ok) {
        await analytics.trackEvent('apply', '/careers', { 
          jobId: selectedJob._id,
          applicationId: response.data.id 
        });
        
        // Build success message
        let message = `Application submitted successfully! Your application ID: ${response.data.id}. Score: ${response.data.score}/100`;
        
        // Show email status
        if (response.data.emailSent === false && response.data.emailError) {
          message += ' (Note: Acknowledgement email could not be sent, but your application was saved.)';
        }
        
        setToast({ type: 'success', message });
        
        // Developer preview link (if Ethereal)
        if (response.data.emailPreviewUrl && import.meta.env.DEV) {
          console.log('📧 Email preview:', response.data.emailPreviewUrl);
        }
        
        setShowModal(false);
        setFormData({ name: '', email: '' });
        setResumeFile(null);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to submit application. Please try again.';
      setToast({ type: 'error', message: errorMessage });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Join Our Team</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be part of a dynamic team building the future of technology
          </p>
        </div>

        {/* Jobs List */}
        <div className="space-y-6">
          {jobs.map((job) => (
            <Card key={job._id} hover={false} className="border-l-4 border-primary-600">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1 mb-4 md:mb-0">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                    <span>📍 {job.location}</span>
                    <span>🏢 {job.dept}</span>
                    <span>⏰ {job.type}</span>
                  </div>
                  
                  <div className="mb-3">
                    <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      {job.requirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:ml-6">
                  <Button onClick={() => handleApply(job)}>
                    Apply Now
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {jobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No open positions at the moment. Check back soon!
            </p>
          </div>
        )}
      </div>

      {/* Application Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={`Apply for ${selectedJob?.title}`}
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* Resume Builder Option */}
          {hasBuilderData && (
            <div className="mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useGeneratedResume}
                  onChange={(e) => {
                    setUseGeneratedResume(e.target.checked);
                    if (e.target.checked) {
                      setResumeFile(null);
                    }
                  }}
                  className="rounded border-gray-300"
                />
                <span className="text-sm font-medium text-gray-700">
                  Use resume from Resume Builder
                </span>
              </label>
              <p className="text-xs text-gray-500 mt-1 ml-6">
                Your saved resume will be automatically attached
              </p>
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {useGeneratedResume ? 'Or upload a different resume' : 'Resume (PDF, DOC, DOCX, TXT)'}
            </label>
            <input
              type="file"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.txt"
              className="w-full"
              disabled={useGeneratedResume}
            />
            {!hasBuilderData && (
              <p className="text-xs text-gray-500 mt-1">
                Or <a href="/resume-builder" className="text-primary-600 hover:underline">create one using our Resume Builder</a>
              </p>
            )}
          </div>

          <div className="flex gap-3 justify-end">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              loading={submitting || generatingPDF}
              loadingText={generatingPDF ? 'Generating PDF...' : 'Submitting...'}
            >
              Submit Application
            </Button>
          </div>
        </form>
      </Modal>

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
