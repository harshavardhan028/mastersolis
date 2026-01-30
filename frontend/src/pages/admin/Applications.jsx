import { useEffect, useState } from 'react';
import { adminApi } from '../../lib/api';
import { CardLoader } from '../../components/ui/Loader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';

export const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [appToDelete, setAppToDelete] = useState(null);
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [sendingEmail, setSendingEmail] = useState(false);

  useEffect(() => {
    loadApplications();
  }, [sortBy, order]);

  const loadApplications = () => {
    setLoading(true);
    adminApi.getApplications({ sortBy, order })
      .then(res => {
        setApplications(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleView = async (app) => {
    try {
      const res = await adminApi.getApplication(app._id);
      setSelectedApp(res.data);
      setShowModal(true);
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to load application details' });
    }
  };

  const handleStatusUpdate = async (appId, status, sendEmail = false) => {
    try {
      await adminApi.updateApplicationStatus(appId, status);
      
      // Send email if status is rejected or hired and sendEmail is true
      if (sendEmail && (status === 'rejected' || status === 'hired')) {
        try {
          setSendingEmail(true);
          const emailResponse = await adminApi.sendStatusEmail(appId, status);
          setToast({ type: 'success', message: `Status updated and ${status === 'rejected' ? 'rejection' : 'congratulations'} email sent!` });
        } catch (emailErr) {
          setToast({ type: 'warning', message: 'Status updated but email failed to send' });
        } finally {
          setSendingEmail(false);
        }
      } else {
        setToast({ type: 'success', message: 'Status updated successfully' });
      }
      
      loadApplications();
      if (selectedApp && selectedApp._id === appId) {
        setSelectedApp({ ...selectedApp, status });
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Failed to update status';
      setToast({ type: 'error', message: errorMsg });
    }
  };

  const handleDelete = (app) => {
    setAppToDelete(app);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (!appToDelete) return;
    
    try {
      await adminApi.deleteApplication(appToDelete._id);
      setToast({ type: 'success', message: 'Application deleted successfully' });
      loadApplications();
      if (selectedApp && selectedApp._id === appToDelete._id) {
        setShowModal(false);
        setSelectedApp(null);
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete application' });
    } finally {
      setShowDeleteConfirm(false);
      setAppToDelete(null);
    }
  };

  const handleViewResume = (appId) => {
    // Include auth token in the request
    const token = localStorage.getItem('token');
    const baseUrl = import.meta.env.VITE_API_BASE || 'http://localhost:5001/api';
    window.open(`${baseUrl}/admin/applications/${appId}/resume?token=${token}`, '_blank');
  };

  const statusColors = {
    new: 'bg-blue-100 text-blue-800',
    pending: 'bg-blue-100 text-blue-800',
    reviewed: 'bg-yellow-100 text-yellow-800',
    shortlisted: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    hired: 'bg-purple-100 text-purple-800',
  };

  const tabs = [
    { id: 'all', label: 'All Applications', count: applications.length },
    { id: 'received', label: 'Received', count: applications.filter(a => ['new', 'pending'].includes(a.status)).length },
    { id: 'shortlisted', label: 'Shortlisted', count: applications.filter(a => a.status === 'shortlisted').length },
    { id: 'rejected', label: 'Rejected', count: applications.filter(a => a.status === 'rejected').length },
    { id: 'hired', label: 'Hired', count: applications.filter(a => a.status === 'hired').length },
  ];

  const filteredApplications = applications.filter(app => {
    if (activeTab === 'all') return true;
    if (activeTab === 'received') return ['new', 'pending'].includes(app.status);
    return app.status === activeTab;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <CardLoader message="Loading applications..." />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Applications</h1>
        <div className="flex gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field"
          >
            <option value="createdAt">Date</option>
            <option value="score">Score</option>
          </select>
          <select
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="input-field"
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="flex gap-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                activeTab === tab.id ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-600'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {filteredApplications.length === 0 ? (
        <Card>
          <p className="text-center text-gray-500">
            {activeTab === 'all' ? 'No applications yet' : `No ${activeTab} applications`}
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredApplications.map((app) => (
            <Card key={app._id} hover={false}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{app.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[app.status]}`}>
                      {app.status}
                    </span>
                    <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-xs font-medium">
                      Score: {app.score}/100
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{app.email}</p>
                  <p className="text-sm text-gray-500">
                    Applied for: <span className="font-medium">{app.jobId?.title || 'N/A'}</span>
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(app.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleView(app)}>
                    View Details
                  </Button>
                  <Button 
                    variant="secondary" 
                    onClick={() => handleStatusUpdate(app._id, 'rejected')}
                  >
                    Reject
                  </Button>
                  <Button 
                    variant="danger" 
                    onClick={() => handleDelete(app)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Application Detail Modal */}
      {selectedApp && (
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title={`Application: ${selectedApp.name}`}
          size="lg"
        >
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Contact Information</h3>
              <p><strong>Name:</strong> {selectedApp.name}</p>
              <p><strong>Email:</strong> {selectedApp.email}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Job Position</h3>
              <p>{selectedApp.jobId?.title}</p>
              <p className="text-sm text-gray-600">{selectedApp.jobId?.dept} - {selectedApp.jobId?.location}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Extracted Information</h3>
              <p><strong>Education:</strong> {selectedApp.extracted?.edu || 'Not specified'}</p>
              <p><strong>Experience:</strong> {selectedApp.extracted?.expYears || 0} years</p>
              <p><strong>Score:</strong> {selectedApp.score}/100</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {selectedApp.extracted?.skills?.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
                {(!selectedApp.extracted?.skills || selectedApp.extracted.skills.length === 0) && (
                  <p className="text-gray-500">No skills extracted</p>
                )}
              </div>
            </div>

            {selectedApp.skillsAnalysis && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Skills Analysis</h3>
                <div className="mb-2">
                  <p className="text-sm font-medium text-green-700">Matched Skills:</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedApp.skillsAnalysis.matched.map((skill) => (
                      <span key={skill} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-red-700">Missing Skills:</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedApp.skillsAnalysis.missing.map((skill) => (
                      <span key={skill} className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Actions</h3>
              <div className="space-y-3 mb-4">
                <select
                  value={selectedApp.status}
                  onChange={(e) => {
                    const newStatus = e.target.value;
                    if (newStatus === 'rejected' || newStatus === 'hired') {
                      // Ask if they want to send email
                      if (confirm(`Send ${newStatus === 'rejected' ? 'rejection' : 'congratulations'} email to ${selectedApp.name}?`)) {
                        handleStatusUpdate(selectedApp._id, newStatus, true);
                      } else {
                        handleStatusUpdate(selectedApp._id, newStatus, false);
                      }
                    } else {
                      handleStatusUpdate(selectedApp._id, newStatus, false);
                    }
                  }}
                  className="input-field w-full"
                  disabled={sendingEmail}
                >
                  <option value="pending">Pending</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="rejected">Rejected</option>
                  <option value="hired">Hired</option>
                </select>
                {(selectedApp.status === 'rejected' || selectedApp.status === 'hired') && (
                  <Button
                    variant="outline"
                    onClick={async () => {
                      try {
                        setSendingEmail(true);
                        await adminApi.sendStatusEmail(selectedApp._id, selectedApp.status);
                        setToast({ 
                          type: 'success', 
                          message: `${selectedApp.status === 'rejected' ? 'Rejection' : 'Congratulations'} email sent to ${selectedApp.name}` 
                        });
                      } catch (err) {
                        setToast({ type: 'error', message: 'Failed to send email' });
                      } finally {
                        setSendingEmail(false);
                      }
                    }}
                    disabled={sendingEmail}
                    className="w-full"
                  >
                    {sendingEmail ? 'Sending...' : `📧 Send ${selectedApp.status === 'rejected' ? 'Rejection' : 'Offer'} Email`}
                  </Button>
                )}
              </div>
              
              <div className="flex gap-3">
                {selectedApp.resumePath && (
                  <Button variant="outline" onClick={() => handleViewResume(selectedApp._id)}>
                    View ATS Resume
                  </Button>
                )}
                <Button 
                  variant="danger" 
                  onClick={() => handleDelete(selectedApp)}
                >
                  Delete Application
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Confirm Delete"
      >
        <p className="mb-4">
          Are you sure you want to delete the application from <strong>{appToDelete?.name}</strong>?
          This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>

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
