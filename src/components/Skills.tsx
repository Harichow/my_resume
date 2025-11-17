interface SkillsProps {
  darkMode: boolean;
}

const skillCategories = {
  Frontend: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'TailwindCSS', 'Redux', 'Next.js', 'Vue.js'],
  Backend: ['Node.js', 'Express', 'Python', 'Django', 'REST API', 'GraphQL', 'PostgreSQL', 'MongoDB'],
  Tools: ['Git', 'Docker', 'Webpack', 'Vite', 'VS Code', 'Figma', 'Postman', 'Jest'],
  Other: ['Responsive Design', 'Accessibility', 'SEO', 'Agile', 'CI/CD', 'Testing', 'Performance Optimization']
};

export default function Skills({ darkMode }: SkillsProps) {
  return (
    <section
      id="skills"
      className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold mb-4 text-center ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Skills & Technologies
        </h2>
        <p className={`text-center mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Technologies I work with
        </p>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {Object.entries(skillCategories).map(([category, skills]) => (
            <div
              key={category}
              className={`p-6 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
            >
              <h3 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map(skill => (
                  <span
                    key={skill}
                    className={`px-4 py-2 rounded-lg transition-transform hover:scale-110 ${
                      darkMode
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        : 'bg-white text-gray-700 hover:bg-blue-50 shadow-sm'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
