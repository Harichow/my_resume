interface SkillsProps {
  darkMode: boolean;
}

const skillCategories = {
  'Languages & Data': ['Python', 'SQL', 'NumPy', 'Pandas', 'SciPy'],
  'Machine Learning': ['TensorFlow', 'PyTorch', 'scikit-learn', 'CNNs', 'CLIP'],
  'Generative AI & NLP': ['OpenAI Whisper', 'Ollama', 'Qwen', 'Sentence Transformers', 'LLM Integration'],
  'Development': ['Streamlit', 'MongoDB', 'Git', 'GitHub']
};

export default function Skills({ darkMode }: SkillsProps) {
  return (
    <section id="skills" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl font-bold mb-4 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Skills & Technologies
        </h2>
        <p className={`text-center mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Tools and methods reflected in my project and internship experience
        </p>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {Object.entries(skillCategories).map(([category, skills]) => (
            <div key={category} className={`p-6 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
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
