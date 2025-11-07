import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { publicApi, analytics } from '../../lib/api';

export const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [allProjects, setAllProjects] = useState([]);
  const [selectedTag, setSelectedTag] = useState('');
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analytics.trackEvent('page_view', '/projects');
    
    publicApi.getProjects()
      .then(res => {
        setProjects(res.data);
        setAllProjects(res.data);
        
        // Extract unique tags
        const allTags = new Set();
        res.data.forEach(project => {
          project.tags.forEach(tag => allTags.add(tag));
        });
        setTags(Array.from(allTags));
        
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleTagFilter = (tag) => {
    setSelectedTag(tag);
    if (tag === '') {
      setProjects(allProjects);
    } else {
      setProjects(allProjects.filter(p => p.tags.includes(tag)));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Projects</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of successful client engagements
          </p>
        </div>

        {/* Tag Filters */}
        {tags.length > 0 && (
          <div className="mb-8">
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={() => handleTagFilter('')}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedTag === ''
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All Projects
              </button>
              {tags.map(tag => (
                <button
                  key={tag}
                  onClick={() => handleTagFilter(tag)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedTag === tag
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project._id}>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {selectedTag ? `No projects found with tag "${selectedTag}"` : 'No projects available at the moment.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
