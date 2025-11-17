import { Download, FileText, Mail } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
  onResumeClick: () => void;
}

export default function Hero({ darkMode, onResumeClick }: HeroProps) {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className={`min-h-screen flex items-center justify-center pt-16 ${
      darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Hi, I'm <span className="text-blue-600">Amilineni Hari</span>
            </h1>
            <p className={`text-xl sm:text-2xl mb-8 ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Full-Stack Developer | Problem Solver | Tech Enthusiast
            </p>
            <p className={`text-lg mb-12 max-w-2xl mx-auto ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Building elegant solutions to complex problems. Passionate about creating
              meaningful user experiences with modern web technologies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={onResumeClick}
                className="group flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg"
              >
                <FileText size={20} />
                <span>View Resume</span>
              </button>

              <a
                href="/hariresume.pdf"
                download
                className="group flex items-center gap-2 px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 shadow-lg"
              >
                <Download size={20} />
                <span>Download Resume</span>
              </a>

              <button
                onClick={scrollToContact}
                className={`group flex items-center gap-2 px-8 py-4 rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg ${
                  darkMode
                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                    : 'bg-white text-gray-900 hover:bg-gray-50 border-2 border-gray-200'
                }`}
              >
                <Mail size={20} />
                <span>Contact Me</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
