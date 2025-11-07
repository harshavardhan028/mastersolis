import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';
import { adminApi } from '../../lib/api';

export const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    dept: '',
    location: '',
    type: 'Full-time',
    requirements: '',
    skills: '',
    status: 'active',
  });

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = () => {
    adminApi.getJobs()
      .then(res => {
        setJobs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleAdd = () => {
    setEditing(null);
    setFormData({
      title: '',
      dept: '',
      location: '',
      type: 'Full-time',
      requirements: '',
      skills: '',
      status: 'active',
    });
    setShowModal(true);
  };

  const handleEdit = (job) => {
    setEditing(job);
    setFormData({
      title: job.title,
      dept: job.dept,
      location: job.location,
      type: job.type,
      requirements: job.requirements.join('\n'),
      skills: job.skills.join(', '),
      status: job.status,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    
    try {
      await adminApi.deleteJob(id);
      setToast({ type: 'success', message: 'Job deleted' });
      loadJobs();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete job' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = {
      title: formData.title,
      dept: formData.dept,
      location: formData.location,
      type: formData.type,
      requirements: formData.requirements.split('\n').map(r => r.trim()).filter(r => r),
      skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
      status: formData.status,
    };

    try {
      if (editing) {
        await adminApi.updateJob(editing._id, data);
        setToast({ type: 'success', message: 'Job updated' });
      } else {
        await adminApi.createJob(data);
        setToast({ type: 'success', message: 'Job created' });
      }
      setShowModal(false);
      loadJobs();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to save job' });
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Job Postings</h1>
        <Button onClick={handleAdd}>Add Job</Button>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job._id} hover={false}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      job.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{job.dept} • {job.location} • {job.type}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.slice(0, 5).map(skill => (
                      <span key={skill} className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-sm">
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 5 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                        +{job.skills.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleEdit(job)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete(job._id)}>Delete</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Job' : 'Add Job'} size="lg">
        <form onSubmit={handleSubmit}>
          <Input
            label="Job Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Department"
              value={formData.dept}
              onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
              required
            />
            <Input
              label="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="input-field"
              >
                <option value="Full-time">Full-time</option>
                <option value="Intern">Intern</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="input-field"
              >
                <option value="active">Active</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Requirements (one per line)</label>
            <textarea
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              className="input-field"
              rows={5}
              required
            />
          </div>

          <Input
            label="Skills (comma-separated)"
            value={formData.skills}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            required
          />

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>

      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
    </div>
  );
};
