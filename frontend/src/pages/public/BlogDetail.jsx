import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { publicApi, analytics } from '../../lib/api';

export const BlogDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(true);
  const [summarizing, setSummarizing] = useState(false);

  useEffect(() => {
    analytics.trackEvent('page_view', `/blog/${id}`);
    
    publicApi.getPost(id)
      .then(res => {
        setPost(res.data);
        setSummary(res.data.aiSummary || '');
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const res = await publicApi.summarizePost(id);
      setSummary(res.data.summary);
    } catch (err) {
      console.error(err);
    } finally {
      setSummarizing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold mb-4">Post not found</h2>
        <Link to="/blog" className="text-primary-600 hover:text-primary-700">
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          to="/blog"
          className="text-primary-600 hover:text-primary-700 mb-6 inline-block"
        >
          ← Back to Blog
        </Link>

        {/* Post Header */}
        <article className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
          
          <div className="flex items-center text-gray-600 mb-8">
            <span>{new Date(post.publishedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
          </div>

          {/* AI Summary Section */}
          {summary && (
            <div className="bg-blue-50 border-l-4 border-primary-600 p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-2">TL;DR (AI Summary)</h3>
              <p className="text-gray-700">{summary}</p>
            </div>
          )}

          {!summary && (
            <div className="mb-8">
              <Button
                variant="outline"
                onClick={handleSummarize}
                disabled={summarizing}
              >
                {summarizing ? 'Generating Summary...' : '✨ AI Summarize'}
              </Button>
            </div>
          )}

          {/* Post Content */}
          <div className="prose prose-lg max-w-none">
            {post.content.split('\n').map((paragraph, idx) => (
              <p key={idx} className="mb-4 text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* SEO Info (if available) */}
          {post.seo && (
            <div className="mt-12 pt-8 border-t">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Meta Description
              </h3>
              <p className="text-gray-600">{post.seo.description}</p>
            </div>
          )}
        </article>
      </div>
    </div>
  );
};
