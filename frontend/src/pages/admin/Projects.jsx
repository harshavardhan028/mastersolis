import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';
import { adminApi } from '../../lib/api';

export const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
  });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = () => {
    adminApi.getProjects()
      .then(res => {
        setProjects(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleAdd = () => {
    setEditing(null);
    setFormData({ title: '', description: '', tags: '' });
    setShowModal(true);
  };

  const handleEdit = (project) => {
    setEditing(project);
    setFormData({
      title: project.title,
      description: project.description,
      tags: project.tags.join(', '),
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    
    try {
      await adminApi.deleteProject(id);
      setToast({ type: 'success', message: 'Project deleted' });
      loadProjects();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete project' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = {
      title: formData.title,
      description: formData.description,
      tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
      images: [],
    };

    try {
      if (editing) {
        await adminApi.updateProject(editing._id, data);
        setToast({ type: 'success', message: 'Project updated' });
      } else {
        await adminApi.createProject(data);
        setToast({ type: 'success', message: 'Project created' });
      }
      setShowModal(false);
      loadProjects();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to save project' });
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
        <Button onClick={handleAdd}>Add Project</Button>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <Card key={project._id} hover={false}>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-3">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleEdit(project)}>Edit</Button>
                <Button variant="danger" onClick={() => handleDelete(project._id)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Project' : 'Add Project'}>
        <form onSubmit={handleSubmit}>
          <Input
            label="Project Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          
          <Textarea
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            required
          />

          <Input
            label="Tags (comma-separated)"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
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
