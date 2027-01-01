import { Code, Briefcase, GraduationCap } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

export default function About({ darkMode }: AboutProps) {
  const cardClass = `p-6 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-blue-50'}`;
  const headingClass = `text-xl font-semibold mb-2 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`;
  const bodyClass = `text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`;

  return (
    <section id="about" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-4xl font-bold mb-12 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            About Me
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className={cardClass}>
              <div className="flex justify-center mb-4"><Code size={40} className="text-blue-600" /></div>
              <h3 className={headingClass}>AI & Machine Learning</h3>
              <p className={bodyClass}>Python, TensorFlow, PyTorch, scikit-learn, CNNs, and CLIP</p>
            </div>
            <div className={cardClass}>
              <div className="flex justify-center mb-4"><Briefcase size={40} className="text-blue-600" /></div>
              <h3 className={headingClass}>Applied AI Projects</h3>
              <p className={bodyClass}>Voice interaction, semantic photo search, and medical image classification</p>
            </div>
            <div className={cardClass}>
              <div className="flex justify-center mb-4"><GraduationCap size={40} className="text-blue-600" /></div>
              <h3 className={headingClass}>Education</h3>
              <p className={bodyClass}>B.Tech in Computer Science and Engineering, Jain University</p>
            </div>
          </div>

          <div className={`p-8 rounded-lg ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
            <p className={`text-lg leading-relaxed mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              I am a Computer Science graduate with hands-on experience in Python, machine learning,
              and AI application development. My work includes a hands-free voice assistant, a
              natural-language photo search application, and a lung cancer detection model for chest
              CT images.
            </p>
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              During my Software Engineer internship at In House Project, I prepared medical image
              datasets, evaluated model performance with classification metrics, and collaborated
              with faculty to document experiments and results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
