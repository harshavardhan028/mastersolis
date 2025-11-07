import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';
import { adminApi } from '../../lib/api';

export const AdminPages = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    slug: '',
    title: '',
    blocks: '[]',
  });

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = () => {
    adminApi.getPages()
      .then(res => {
        setPages(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleAdd = () => {
    setEditing(null);
    setFormData({ slug: '', title: '', blocks: '[]' });
    setShowModal(true);
  };

  const handleEdit = (page) => {
    setEditing(page);
    setFormData({
      slug: page.slug,
      title: page.title,
      blocks: JSON.stringify(page.blocks, null, 2),
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    
    try {
      await adminApi.deletePage(id);
      setToast({ type: 'success', message: 'Page deleted' });
      loadPages();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete page' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const data = {
        slug: formData.slug,
        title: formData.title,
        blocks: JSON.parse(formData.blocks),
      };

      if (editing) {
        await adminApi.updatePage(editing._id, data);
        setToast({ type: 'success', message: 'Page updated' });
      } else {
        await adminApi.createPage(data);
        setToast({ type: 'success', message: 'Page created' });
      }
      setShowModal(false);
      loadPages();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to save page. Check JSON format.' });
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Pages</h1>
        <Button onClick={handleAdd}>Add Page</Button>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="space-y-4">
          {pages.map((page) => (
            <Card key={page._id} hover={false}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{page.title}</h3>
                  <p className="text-sm text-gray-600">Slug: /{page.slug}</p>
                  <p className="text-sm text-gray-500 mt-1">{page.blocks.length} block(s)</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleEdit(page)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete(page._id)}>Delete</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Page' : 'Add Page'} size="lg">
        <form onSubmit={handleSubmit}>
          <Input
            label="Slug"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            placeholder="about, contact, etc."
            required
            disabled={!!editing}
          />
          
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blocks (JSON Array)
            </label>
            <textarea
              value={formData.blocks}
              onChange={(e) => setFormData({ ...formData, blocks: e.target.value })}
              className="input-field font-mono text-sm"
              rows={10}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Example: [{`{"type":"hero","content":{"title":"Title"},"order":1}`}]
            </p>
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
