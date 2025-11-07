import { Link, useLocation, useNavigate } from 'react-router-dom';
import { clearAuth } from '../../lib/auth';

export const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/pages', label: 'Pages', icon: '📄' },
    { path: '/admin/services', label: 'Services', icon: '🛠️' },
    { path: '/admin/projects', label: 'Projects', icon: '💼' },
    { path: '/admin/posts', label: 'Blog Posts', icon: '📝' },
    { path: '/admin/testimonials', label: 'Testimonials', icon: '💬' },
    { path: '/admin/case-studies', label: 'Case Studies', icon: '📚' },
    { path: '/admin/jobs', label: 'Jobs', icon: '👔' },
    { path: '/admin/applications', label: 'Applications', icon: '📋' },
    { path: '/admin/contacts', label: 'Contacts', icon: '📧' },
    { path: '/admin/analytics', label: 'Analytics', icon: '📈' },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    clearAuth();
    navigate('/admin/login');
  };

  return (
    <div className="bg-gray-900 text-white w-64 min-h-screen flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <h2 className="text-xl font-bold text-primary-400">Admin Panel</h2>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
        >
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};
