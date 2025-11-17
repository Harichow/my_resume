import { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
}

interface ProjectsProps {
  darkMode: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured online shopping platform with cart, payments, and admin panel',
    longDescription: 'Built a comprehensive e-commerce solution using React, Node.js, and MongoDB. Features include user authentication, product catalog with search and filters, shopping cart with persistent storage, secure payment integration, order management, and a powerful admin dashboard for inventory and analytics.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'TailwindCSS'],
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/yourusername/ecommerce'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates',
    longDescription: 'Developed a modern task management application inspired by Trello and Asana. Features drag-and-drop kanban boards, real-time collaboration using WebSockets, team workspaces, task assignments with due dates, file attachments, comments, and activity tracking. Built with React, TypeScript, and Supabase for real-time data sync.',
    tags: ['React', 'TypeScript', 'Supabase', 'WebSockets', 'Drag & Drop'],
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/yourusername/taskmanager'
  },
  
];

export default function Projects({ darkMode }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const allTags = ['All', ...Array.from(new Set(projects.flatMap(p => p.tags)))];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.tags.includes(filter));

  return (
    <section
      id="projects"
      className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold mb-4 text-center ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Projects
        </h2>
        <p className={`text-center mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Here are some of my recent works
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                filter === tag
                  ? 'bg-blue-600 text-white'
                  : darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              darkMode={darkMode}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          darkMode={darkMode}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
