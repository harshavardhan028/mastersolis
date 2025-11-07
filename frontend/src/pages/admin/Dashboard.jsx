import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { CardLoader } from '../../components/ui/Loader';
import { adminApi } from '../../lib/api';

export const AdminDashboard = () => {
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
        <CardLoader message="Loading dashboard analytics..." />
      </div>
    );
  }

  const stats = [
    { label: 'Page Views', value: analytics?.counts?.pageViews || 0, icon: '👁️', color: 'bg-blue-500' },
    { label: 'Applications', value: analytics?.counts?.applications || 0, icon: '📋', color: 'bg-green-500' },
    { label: 'Contacts', value: analytics?.counts?.contacts || 0, icon: '📧', color: 'bg-purple-500' },
    { label: 'Total Events', value: (analytics?.counts?.pageViews || 0) + (analytics?.counts?.applicationEvents || 0) + (analytics?.counts?.contactEvents || 0), icon: '📊', color: 'bg-orange-500' },
  ];

  const quickLinks = [
    { to: '/admin/posts', label: 'Manage Posts', icon: '📝' },
    { to: '/admin/services', label: 'Manage Services', icon: '🛠️' },
    { to: '/admin/projects', label: 'Manage Projects', icon: '💼' },
    { to: '/admin/applications', label: 'View Applications', icon: '📋' },
    { to: '/admin/contacts', label: 'View Contacts', icon: '📧' },
    { to: '/admin/jobs', label: 'Manage Jobs', icon: '👔' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to the admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label} hover={false}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`${stat.color} text-white w-12 h-12 rounded-lg flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* AI Narrative */}
      {analytics?.narrative && (
        <Card className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            📈 AI Analytics Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{analytics.narrative}</p>
        </Card>
      )}

      {/* Quick Links */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow text-center"
            >
              <div className="text-3xl mb-2">{link.icon}</div>
              <div className="text-sm font-medium text-gray-900">{link.label}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
