import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AdminSidebar } from './components/layout/AdminSidebar';
import { Chatbot } from './components/Chatbot';
import { ShaderBackground } from './components/three/ShaderBackground';
import { isAuthenticated } from './lib/auth';

// Public Pages
import { Home } from './pages/public/Home';
import { About } from './pages/public/About';
import { Services } from './pages/public/Services';
import { Projects } from './pages/public/Projects';
import { BlogList } from './pages/public/BlogList';
import { BlogDetail } from './pages/public/BlogDetail';
import { Careers } from './pages/public/Careers';
import { Contact } from './pages/public/Contact';
import { ResumeBuilder } from './pages/ResumeBuilder';
import { AnimationTest } from './pages/AnimationTest';

// Admin Pages
import { AdminLogin } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminPages } from './pages/admin/Pages';
import { AdminServices } from './pages/admin/Services';
import { AdminProjects } from './pages/admin/Projects';
import { AdminPosts } from './pages/admin/Posts';
import { AdminTestimonials } from './pages/admin/Testimonials';
import { AdminCaseStudies } from './pages/admin/CaseStudies';
import { AdminJobs } from './pages/admin/Jobs';
import { AdminApplications } from './pages/admin/Applications';
import { AdminContacts } from './pages/admin/Contacts';
import { AdminAnalytics } from './pages/admin/Analytics';

// Public Layout (with shader background for all pages except home)
const PublicLayout = ({ showBackground = true }) => (
  <div className="flex flex-col min-h-screen relative">
    {showBackground && <ShaderBackground />}
    <Navbar />
    <main className="flex-1 relative z-10">
      <Outlet />
    </main>
    <Footer />
    <Chatbot />
  </div>
);

// Home Layout (without shader background - uses its own hero particles)
const HomeLayout = () => (
  <div className="flex flex-col min-h-screen relative">
    <Navbar />
    <main className="flex-1 relative z-10">
      <Outlet />
    </main>
    <Footer />
    <Chatbot />
  </div>
);

// Admin Layout (with shader background)
const AdminLayout = () => {
  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex min-h-screen relative">
      <ShaderBackground />
      <AdminSidebar />
      <main className="flex-1 relative z-10">
        <Outlet />
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Route (no shader background) */}
        <Route element={<HomeLayout />}>
          <Route path="/" element={<Home />} />
        </Route>

        {/* Other Public Routes (with shader background) */}
        <Route element={<PublicLayout />}>
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/animation-test" element={<AnimationTest />} />
        </Route>

        {/* Admin Login (no layout) */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="pages" element={<AdminPages />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="posts" element={<AdminPosts />} />
          <Route path="testimonials" element={<AdminTestimonials />} />
          <Route path="case-studies" element={<AdminCaseStudies />} />
          <Route path="jobs" element={<AdminJobs />} />
          <Route path="applications" element={<AdminApplications />} />
          <Route path="contacts" element={<AdminContacts />} />
          <Route path="analytics" element={<AdminAnalytics />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<div className="flex items-center justify-center min-h-screen"><h1 className="text-2xl">404 - Page Not Found</h1></div>} />
      </Routes>
    </Router>
  );
}

export default App;
