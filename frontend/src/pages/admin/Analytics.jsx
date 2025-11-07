import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { adminApi } from '../../lib/api';

export const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getAnalyticsSummary()
      .then(res => {
        setAnalytics(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const metrics = [
    { label: 'Total Page Views', value: analytics?.counts?.pageViews || 0, icon: '👁️', color: 'bg-blue-500' },
    { label: 'Job Applications', value: analytics?.counts?.applications || 0, icon: '📋', color: 'bg-green-500' },
    { label: 'Contact Submissions', value: analytics?.counts?.contacts || 0, icon: '📧', color: 'bg-purple-500' },
    { label: 'Application Events', value: analytics?.counts?.applicationEvents || 0, icon: '✅', color: 'bg-indigo-500' },
    { label: 'Contact Events', value: analytics?.counts?.contactEvents || 0, icon: '💬', color: 'bg-pink-500' },
    { label: 'Total Events', value: (analytics?.counts?.pageViews || 0) + (analytics?.counts?.applicationEvents || 0) + (analytics?.counts?.contactEvents || 0), icon: '📊', color: 'bg-orange-500' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
        <p className="text-gray-600">Website performance and engagement metrics</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {metrics.map((metric) => (
          <Card key={metric.label} hover={false}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
                <p className="text-4xl font-bold text-gray-900">{metric.value}</p>
              </div>
              <div className={`${metric.color} text-white w-16 h-16 rounded-lg flex items-center justify-center text-3xl`}>
                {metric.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* AI Narrative */}
      {analytics?.narrative && (
        <Card>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            📈 AI-Generated Summary
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">{analytics.narrative}</p>
        </Card>
      )}

      {!analytics?.narrative && (
        <Card>
          <p className="text-center text-gray-500">No analytics narrative available</p>
        </Card>
      )}
    </div>
  );
};
