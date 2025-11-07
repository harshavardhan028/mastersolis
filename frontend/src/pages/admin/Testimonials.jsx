import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';
import { adminApi } from '../../lib/api';

export const AdminTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    text: '',
    source: '',
  });

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = () => {
    adminApi.getTestimonials()
      .then(res => {
        setTestimonials(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleAdd = () => {
    setEditing(null);
    setFormData({ name: '', role: '', text: '', source: '' });
    setShowModal(true);
  };

  const handleEdit = (testimonial) => {
    setEditing(testimonial);
    setFormData({
      name: testimonial.name,
      role: testimonial.role,
      text: testimonial.text,
      source: testimonial.source || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    
    try {
      await adminApi.deleteTestimonial(id);
      setToast({ type: 'success', message: 'Testimonial deleted' });
      loadTestimonials();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete testimonial' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        await adminApi.updateTestimonial(editing._id, formData);
        setToast({ type: 'success', message: 'Testimonial updated' });
      } else {
        await adminApi.createTestimonial(formData);
        setToast({ type: 'success', message: 'Testimonial created' });
      }
      setShowModal(false);
      loadTestimonials();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to save testimonial' });
    }
  };

  const handleRephrase = async () => {
    if (!formData.text) {
      setToast({ type: 'warning', message: 'Please enter testimonial text first' });
      return;
    }

    setGenerating(true);
    try {
      const res = await adminApi.generateText(`Rephrase this testimonial professionally: "${formData.text}"`);
      if (res.data.ok) {
        setFormData({ ...formData, text: res.data.text });
        setToast({ type: 'success', message: 'Testimonial rephrased successfully' });
      } else {
        setToast({ type: 'error', message: res.data.error || 'Failed to rephrase testimonial' });
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Failed to rephrase testimonial';
      setToast({ type: 'error', message: errorMsg });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Testimonials</h1>
        <Button onClick={handleAdd}>Add Testimonial</Button>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((testimonial) => (
            <Card key={testimonial._id} hover={false}>
              <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
              <div className="border-t pt-3">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
                {testimonial.source && (
                  <p className="text-xs text-gray-500 mt-1">Source: {testimonial.source}</p>
                )}
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" onClick={() => handleEdit(testimonial)}>Edit</Button>
                <Button variant="danger" onClick={() => handleDelete(testimonial._id)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Testimonial' : 'Add Testimonial'}>
        <form onSubmit={handleSubmit}>
          <Input
            label="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          
          <Input
            label="Role/Title"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            required
          />

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Testimonial Text</label>
              <Button
                type="button"
                variant="outline"
                onClick={handleRephrase}
                disabled={generating}
                className="text-sm py-1 px-3"
              >
                {generating ? '✨ Rephrasing...' : '✨ AI Rephrase'}
              </Button>
            </div>
            <textarea
              value={formData.text}
              onChange={(e) => setFormData({ ...formData, text: e.target.value })}
              className="input-field"
              rows={4}
              required
            />
          </div>

          <Input
            label="Source (optional)"
            value={formData.source}
            onChange={(e) => setFormData({ ...formData, source: e.target.value })}
            placeholder="LinkedIn, Google Reviews, etc."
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
