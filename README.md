# React Portfolio

A beautiful, production-ready single-page portfolio website built with React, TypeScript, and TailwindCSS.

## Features

- 🎨 Beautiful, modern design with dark/light mode toggle
- 📱 Fully responsive (mobile-first design)
- ♿ Accessible (keyboard navigation, ARIA labels, semantic HTML)
- 📄 Resume viewer with download functionality
- 🎯 Project showcase with filtering
- 📧 Contact form with client-side validation (mailto)
- 🚀 Performance optimized (lazy loading)
- 🎭 Smooth animations and transitions

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd project
```

2. Install dependencies:
```bash
npm install
```

3. **Add your resume file:**
   - Place your resume PDF file at `/public/hariresume.pdf`
   - The file name must be exactly `hariresume.pdf` or you'll need to update the references in the code

### Running Locally

Start the development server:
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## Customization

### Personal Information

Update the following files with your information:

1. **src/components/Hero.tsx** - Update name, tagline, and description
2. **src/components/About.tsx** - Update bio and personal information
3. **src/components/Projects.tsx** - Update projects array with your projects
4. **src/components/Skills.tsx** - Update skill categories with your skills
5. **src/components/Contact.tsx** - Update email address (search for `your.email@example.com`)
6. **src/components/Footer.tsx** - Update social media links and name

### Resume File

Place your resume PDF at `/public/hariresume.pdf`. The application provides three ways to access the resume:

1. **View in Modal** - Embedded PDF viewer (desktop only)
2. **Download** - Direct download link
3. **Open in New Tab** - Opens PDF in new browser tab

On mobile devices, the resume automatically opens in a new tab instead of showing the modal viewer.

## Building for Production

Build the project:
```bash
npm run build
```

The built files will be in the `dist/` directory.

### Deploying

This is a static site and can be deployed to any static hosting service:

#### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

#### Vercel
```bash
npm run build
# Import your repository on Vercel
# Build command: npm run build
# Output directory: dist
```

#### GitHub Pages
```bash
npm run build
# Copy contents of 'dist' folder to your gh-pages branch
```

## Project Structure

```
project/
├── public/
│   └── hariresume.pdf          # Your resume file (add this)
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Hero.tsx            # Hero section
│   │   ├── About.tsx           # About section
│   │   ├── Projects.tsx        # Projects section
│   │   ├── ProjectCard.tsx     # Individual project card
│   │   ├── ProjectModal.tsx    # Project details modal
│   │   ├── Skills.tsx          # Skills section
│   │   ├── Contact.tsx         # Contact form
│   │   ├── Footer.tsx          # Footer with social links
│   │   └── ResumeModal.tsx     # Resume viewer modal
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── package.json
└── README.md
```

## Features in Detail

### Dark Mode
- Toggle between light and dark themes
- Preference saved in localStorage
- Accessible theme switcher

### Resume Viewer
- Modal viewer with embedded PDF (desktop)
- Direct download option
- Open in new tab option
- Mobile-optimized (opens in new tab)
- Keyboard accessible (ESC to close)

### Projects
- Filterable by technology tags
- Modal with detailed descriptions
- Links to live demos and GitHub repos
- Lazy-loaded images for performance

### Contact Form
- Client-side validation
- Opens default email client (mailto)
- Accessible form fields with error messages
- No backend required

### Accessibility
- Semantic HTML
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader friendly

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Lucide React** - Icons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this template for your own portfolio!

## Support

If you have any questions or need help customizing the portfolio, please open an issue on GitHub.
