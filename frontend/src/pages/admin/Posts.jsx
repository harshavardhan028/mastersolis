import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Modal } from '../../components/ui/Modal';
import { Toast } from '../../components/ui/Toast';
import { adminApi } from '../../lib/api';

export const AdminPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: '',
    seoTitle: '',
    seoDescription: '',
  });

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    adminApi.getPosts()
      .then(res => {
        setPosts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleAdd = () => {
    setEditing(null);
    setFormData({ title: '', content: '', tags: '', seoTitle: '', seoDescription: '' });
    setShowModal(true);
  };

  const handleEdit = (post) => {
    setEditing(post);
    setFormData({
      title: post.title,
      content: post.content,
      tags: post.tags.join(', '),
      seoTitle: post.seo?.title || '',
      seoDescription: post.seo?.description || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    
    try {
      await adminApi.deletePost(id);
      setToast({ type: 'success', message: 'Post deleted' });
      loadPosts();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete post' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = {
      title: formData.title,
      content: formData.content,
      tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
      seo: {
        title: formData.seoTitle || formData.title,
        description: formData.seoDescription,
      },
    };

    try {
      if (editing) {
        await adminApi.updatePost(editing._id, data);
        setToast({ type: 'success', message: 'Post updated' });
      } else {
        await adminApi.createPost(data);
        setToast({ type: 'success', message: 'Post created' });
      }
      setShowModal(false);
      loadPosts();
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to save post' });
    }
  };

  const handleGenerateSEO = async () => {
    if (!formData.title || !formData.content) {
      setToast({ type: 'warning', message: 'Please enter title and content first' });
      return;
    }

    setGenerating(true);
    try {
      const res = await adminApi.generateText(`Generate SEO meta description for blog post titled "${formData.title}". Content preview: ${formData.content.substring(0, 200)}`);
      if (res.data.ok) {
        setFormData({ ...formData, seoDescription: res.data.text });
        setToast({ type: 'success', message: 'SEO description generated successfully' });
      } else {
        setToast({ type: 'error', message: res.data.error || 'Failed to generate SEO' });
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Failed to generate SEO';
      setToast({ type: 'error', message: errorMsg });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Blog Posts</h1>
        <Button onClick={handleAdd}>Add Post</Button>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <Card key={post._id} hover={false}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{post.title}</h3>
                  <p className="text-gray-600 mb-3 line-clamp-2">{post.content}</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">
                    {new Date(post.publishedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleEdit(post)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete(post._id)}>Delete</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Post' : 'Add Post'} size="lg">
        <form onSubmit={handleSubmit}>
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          
          <Textarea
            label="Content"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            rows={10}
            required
          />

          <Input
            label="Tags (comma-separated)"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          />

          <Input
            label="SEO Title (optional)"
            value={formData.seoTitle}
            onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
          />

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">SEO Description</label>
              <Button
                type="button"
                variant="outline"
                onClick={handleGenerateSEO}
                disabled={generating}
                className="text-sm py-1 px-3"
              >
                {generating ? '✨ Generating...' : '✨ AI Generate'}
              </Button>
            </div>
            <textarea
              value={formData.seoDescription}
              onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
              className="input-field"
              rows={2}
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
