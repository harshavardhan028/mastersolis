import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';
import { adminApi } from '../../lib/api';

export const AdminCaseStudies = () => {
  const [caseStudies, setCaseStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    aiSummary: '',
  });

  useEffect(() => {
    loadCaseStudies();
  }, []);

  const loadCaseStudies = () => {
    adminApi.getCaseStudies()
      .then(res => {
        setCaseStudies(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleAdd = () => {
    setEditing(null);
    setFormData({ title: '', body: '', aiSummary: '' });
    setShowModal(true);
  };

  const handleEdit = (caseStudy) => {
    setEditing(caseStudy);
    setFormData({
      title: caseStudy.title,
      body: caseStudy.body,
      aiSummary: caseStudy.aiSummary || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    
    try {
      await adminApi.deleteCaseStudy(id);
      setToast({ type: 'success', message: 'Case study deleted' });
      loadCaseStudies();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete case study' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        await adminApi.updateCaseStudy(editing._id, formData);
        setToast({ type: 'success', message: 'Case study updated' });
      } else {
        await adminApi.createCaseStudy(formData);
        setToast({ type: 'success', message: 'Case study created' });
      }
      setShowModal(false);
      loadCaseStudies();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to save case study' });
    }
  };

  const handleGenerateSummary = async () => {
    if (!formData.body) {
      setToast({ type: 'warning', message: 'Please enter case study content first' });
      return;
    }

    setGenerating(true);
    try {
      const res = await adminApi.generateText(`Generate a brief summary for this case study: ${formData.body.substring(0, 500)}`);
      setFormData({ ...formData, aiSummary: res.data.text });
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to generate summary' });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Case Studies</h1>
        <Button onClick={handleAdd}>Add Case Study</Button>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="space-y-4">
          {caseStudies.map((cs) => (
            <Card key={cs._id} hover={false}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{cs.title}</h3>
                  <p className="text-gray-600 mb-2 line-clamp-3">{cs.body}</p>
                  {cs.aiSummary && (
                    <div className="bg-blue-50 p-3 rounded mt-3">
                      <p className="text-sm text-gray-700"><strong>Summary:</strong> {cs.aiSummary}</p>
                    </div>
                  )}
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" onClick={() => handleEdit(cs)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete(cs._id)}>Delete</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Case Study' : 'Add Case Study'} size="lg">
        <form onSubmit={handleSubmit}>
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          
          <Textarea
            label="Content"
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            rows={10}
            required
          />

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">AI Summary</label>
              <Button
                type="button"
                variant="outline"
                onClick={handleGenerateSummary}
                disabled={generating}
                className="text-sm py-1 px-3"
              >
                {generating ? '✨ Generating...' : '✨ AI Generate'}
              </Button>
            </div>
            <textarea
              value={formData.aiSummary}
              onChange={(e) => setFormData({ ...formData, aiSummary: e.target.value })}
              className="input-field"
              rows={3}
              placeholder="Click AI Generate to create a summary"
            />
          </div>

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
