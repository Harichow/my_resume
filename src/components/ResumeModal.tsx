import { useEffect, useState } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';

interface ResumeModalProps {
  darkMode: boolean;
  onClose: () => void;
}

export default function ResumeModal({ darkMode, onClose }: ResumeModalProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('resize', checkMobile);
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (isMobile) {
    window.open('/hariresume.pdf', '_blank');
    onClose();
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume viewer"
    >
      <div
        className={`relative w-full max-w-5xl h-[90vh] rounded-lg shadow-2xl overflow-hidden ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex items-center justify-between p-4 border-b ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Resume
          </h2>

          <div className="flex items-center gap-2">
            <a
              href="/hariresume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode
                  ? 'bg-gray-700 text-white hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}
              aria-label="Open resume in new tab"
            >
              <ExternalLink size={18} />
              <span className="hidden sm:inline">Open</span>
            </a>

            <a
              href="/hariresume.pdf"
              download
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
              aria-label="Download resume"
            >
              <Download size={18} />
              <span className="hidden sm:inline">Download</span>
            </a>

            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode
                  ? 'bg-gray-700 hover:bg-gray-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
              }`}
              aria-label="Close resume viewer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="w-full h-[calc(100%-4rem)]">
          <iframe
            src="/hariresume.pdf"
            className="w-full h-full"
            title="Resume PDF"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
