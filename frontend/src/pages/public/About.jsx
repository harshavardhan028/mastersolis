import { useEffect, useState } from 'react';
import { publicApi, analytics } from '../../lib/api';

export const About = () => {
  const [page, setPage] = useState(null);

  useEffect(() => {
    analytics.trackEvent('page_view', '/about');
    
    publicApi.getPage('about')
      .then(res => setPage(res.data))
      .catch(err => console.error('Page not found:', err));
  }, []);

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About Mastersolis Infotech
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming Ideas into Digital Excellence Since Day One
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600">
              To empower businesses with cutting-edge technology solutions that drive innovation and growth. We believe in turning complex challenges into elegant, scalable solutions.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-4xl mb-4">👁️</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600">
              To be the most trusted technology partner for companies looking to transform their digital presence and achieve sustainable competitive advantage in the digital age.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-4xl mb-4">⭐</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600">
              Excellence, Innovation, Integrity, and Customer Success guide everything we do. We're committed to delivering exceptional results and building lasting partnerships.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gradient-to-br from-primary-50 to-blue-100 rounded-lg p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Team</h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto text-center">
            Our team brings together diverse expertise and passion for innovation, working collaboratively to deliver exceptional results and exceed client expectations. With decades of combined experience in AI, software development, cloud computing, and digital transformation, we're equipped to tackle the most complex challenges.
          </p>
        </div>

        {/* Milestones */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Company Milestones</h2>
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-24 text-right mr-8">
                <span className="text-lg font-semibold text-primary-600">2020</span>
              </div>
              <div className="flex-1 bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">Company Founded</h3>
                <p className="text-gray-600">
                  Started with a vision to transform how businesses leverage technology
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-24 text-right mr-8">
                <span className="text-lg font-semibold text-primary-600">2021</span>
              </div>
              <div className="flex-1 bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">AI Practice Launch</h3>
                <p className="text-gray-600">
                  Established our AI and Machine Learning center of excellence
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-24 text-right mr-8">
                <span className="text-lg font-semibold text-primary-600">2022</span>
              </div>
              <div className="flex-1 bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">50+ Projects Delivered</h3>
                <p className="text-gray-600">
                  Crossed milestone of 50 successful project deliveries across multiple industries
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-24 text-right mr-8">
                <span className="text-lg font-semibold text-primary-600">2023</span>
              </div>
              <div className="flex-1 bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">Global Expansion</h3>
                <p className="text-gray-600">
                  Expanded operations to serve clients across three continents
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-lg shadow-md p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <div className="text-2xl mr-4">✅</div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Proven Expertise</h3>
                <p className="text-gray-600">Decades of combined experience delivering complex projects</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-2xl mr-4">🚀</div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Innovation First</h3>
                <p className="text-gray-600">Always leveraging the latest technologies and best practices</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-2xl mr-4">🤝</div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Client Partnership</h3>
                <p className="text-gray-600">We're not just vendors, we're long-term partners in your success</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-2xl mr-4">🎯</div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Results Driven</h3>
                <p className="text-gray-600">Focused on delivering measurable business outcomes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
