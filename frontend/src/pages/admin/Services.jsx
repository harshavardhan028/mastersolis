import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';
import { adminApi } from '../../lib/api';

export const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    tags: '',
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = () => {
    adminApi.getServices()
      .then(res => {
        setServices(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleAdd = () => {
    setEditing(null);
    setFormData({ name: '', description: '', tags: '' });
    setShowModal(true);
  };

  const handleEdit = (service) => {
    setEditing(service);
    setFormData({
      name: service.name,
      description: service.description,
      tags: service.tags.join(', '),
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    
    try {
      await adminApi.deleteService(id);
      setToast({ type: 'success', message: 'Service deleted' });
      loadServices();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete service' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = {
      name: formData.name,
      description: formData.description,
      tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
    };

    try {
      if (editing) {
        await adminApi.updateService(editing._id, data);
        setToast({ type: 'success', message: 'Service updated' });
      } else {
        await adminApi.createService(data);
        setToast({ type: 'success', message: 'Service created' });
      }
      setShowModal(false);
      loadServices();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to save service' });
    }
  };

  const handleGenerateDescription = async () => {
    if (!formData.name) {
      setToast({ type: 'warning', message: 'Please enter a service name first' });
      return;
    }

    setGenerating(true);
    try {
      const res = await adminApi.generateText(`Generate a professional service description for: ${formData.name}`);
      if (res.data.ok) {
        setFormData({ ...formData, description: res.data.text });
        setToast({ type: 'success', message: 'Description generated successfully' });
      } else {
        setToast({ type: 'error', message: res.data.error || 'Failed to generate description' });
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Failed to generate description';
      setToast({ type: 'error', message: errorMsg });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Services</h1>
        <Button onClick={handleAdd}>Add Service</Button>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service) => (
            <Card key={service._id} hover={false}>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.name}</h3>
              <p className="text-gray-600 mb-3">{service.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {service.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleEdit(service)}>Edit</Button>
                <Button variant="danger" onClick={() => handleDelete(service._id)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Service' : 'Add Service'}>
        <form onSubmit={handleSubmit}>
          <Input
            label="Service Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <Button
                type="button"
                variant="outline"
                onClick={handleGenerateDescription}
                disabled={generating}
                className="text-sm py-1 px-3"
              >
                {generating ? '✨ Generating...' : '✨ AI Generate'}
              </Button>
            </div>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field"
              rows={4}
              required
            />
          </div>

          <Input
            label="Tags (comma-separated)"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            placeholder="AI, Machine Learning, Data Science"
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
