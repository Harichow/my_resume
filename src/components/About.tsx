import { Code, Briefcase, GraduationCap } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

export default function About({ darkMode }: AboutProps) {
  return (
    <section
      id="about"
      className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-4xl font-bold mb-12 text-center ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            About Me
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className={`p-6 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-blue-50'} transition-transform hover:scale-105`}>
              <div className="flex justify-center mb-4">
                <Code size={40} className="text-blue-600" />
              </div>
              <h3 className={`text-xl font-semibold mb-2 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Developer
              </h3>
              <p className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Crafting clean, efficient code with modern frameworks and best practices
              </p>
            </div>

            <div className={`p-6 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-blue-50'} transition-transform hover:scale-105`}>
              <div className="flex justify-center mb-4">
                <Briefcase size={40} className="text-blue-600" />
              </div>
              <h3 className={`text-xl font-semibold mb-2 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Experience
              </h3>
              <p className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Building production-ready applications that solve real-world problems
              </p>
            </div>

            <div className={`p-6 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-blue-50'} transition-transform hover:scale-105`}>
              <div className="flex justify-center mb-4">
                <GraduationCap size={40} className="text-blue-600" />
              </div>
              <h3 className={`text-xl font-semibold mb-2 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Learning
              </h3>
              <p className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Constantly exploring new technologies and expanding my skill set
              </p>
            </div>
          </div>

          <div className={`p-8 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
            <p className={`text-lg leading-relaxed mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              I'm a passionate full-stack developer with a strong focus on creating intuitive and
              performant web applications. With expertise in modern JavaScript frameworks and a keen
              eye for design, I bridge the gap between functionality and user experience.
            </p>
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              When I'm not coding, you'll find me contributing to open-source projects, writing
              technical articles, or exploring the latest trends in web development. I believe in
              writing clean, maintainable code and following industry best practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
