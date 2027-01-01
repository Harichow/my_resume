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
    title: 'AI Voice Assistant',
    description: 'Hands-free voice assistant with speech recognition, conversational responses, and spoken output.',
    longDescription: 'Built a hands-free assistant combining OpenAI Whisper speech recognition, Qwen 2.5:3B responses through Ollama, and macOS text-to-speech. Added adaptive microphone calibration, silence-based voice detection, spoken requests up to 60 seconds, and voice-controlled conversation management with eight-turn memory and contextual follow-up questions.',
    tags: ['Python', 'OpenAI Whisper', 'Ollama', 'Qwen 2.5:3B', 'NumPy', 'SciPy'],
    image: ''
  },
  {
    id: 2,
    title: 'AI Photo Search Studio',
    description: 'Search personal photo collections using natural-language descriptions.',
    longDescription: 'Developed an AI-powered photo search application with Streamlit and CLIP ViT-B-32 to match text descriptions with images. Implemented similarity ranking and filtering, plus photo uploads, collection management, and search history.',
    tags: ['Python', 'Streamlit', 'CLIP', 'Sentence Transformers', 'PyTorch'],
    image: ''
  },
  {
    id: 3,
    title: 'Lung Cancer Detection',
    description: 'Chest CT image classification model developed during a Software Engineer internship.',
    longDescription: 'Developed a lung cancer detection model using DenseNet-121 and TensorFlow to classify chest CT images. Prepared DICOM and JPEG data with resizing, normalization, and augmentation. Evaluated model performance using accuracy, precision, recall, F1 score, and AUC-ROC, and collaborated with faculty to refine results and document experiments.',
    tags: ['Python', 'TensorFlow', 'DenseNet-121', 'Medical Imaging', 'Model Evaluation'],
    image: ''
  }
];

export default function Projects({ darkMode }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const allTags = ['All', ...Array.from(new Set(projects.flatMap(p => p.tags)))];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.tags.includes(filter));

  return (
    <section id="projects" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold mb-4 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Selected AI & ML Projects
        </h2>
        <p className={`text-center mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Applied machine learning, generative AI, and practical software engineering
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              aria-pressed={filter === tag}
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
