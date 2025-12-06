# Cybersecurity Awareness Platform

An interactive web-based learning platform designed to help non-technical university students build foundational cybersecurity awareness through engaging modules and hands-on exercises.

## Overview

This platform provides a streamlined, no-login educational experience focused on two critical cybersecurity topics:

- **Password Security** - Learn to create strong, secure passwords with an interactive strength meter powered by zxcvbn
- **Phishing Awareness** - Understand social engineering attacks and how to protect yourself

## Features

### 🔐 Interactive Learning
- **Module-based structure** with focused educational content
- **Password Strength Meter** using the industry-standard zxcvbn library
- **Real-time feedback** on password security
- **Visual examples** of phishing attacks

### 📝 Automated Assessments
- **Multiple-choice quizzes** for each module
- **Instant grading** with clear visual feedback
- **Detailed explanations** for all answers
- **Score tracking** to monitor learning progress

### 🚀 User-Friendly Design
- **No login required** - all learning happens locally in the browser
- **Responsive design** that works on desktop and mobile devices
- **Clean, modern UI** built with Tailwind CSS
- **Intuitive navigation** between modules

## Technology Stack

### Core Framework
- **Next.js 16** - React framework with App Router for modern web development
- **React 19** - Latest version of React for building user interfaces
- **TypeScript** - Type-safe JavaScript for better code quality

### Styling
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **PostCSS** - CSS processing with autoprefixer support

### Security Tools
- **zxcvbn** - Dropbox's password strength estimation library
- Provides realistic password strength assessment
- Offers actionable feedback and suggestions

### Development Tools
- **ESLint** - Code linting for consistent code style
- **TypeScript ESLint** - TypeScript-specific linting rules
- **VS Code** - Recommended IDE with optimized settings

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Liow17/FYP-test.git
cd FYP-test
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

The page will auto-reload when you make changes to the code.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
FYP-test/
├── app/                          # Next.js App Router directory
│   ├── components/              # Reusable React components
│   │   ├── PasswordStrengthMeter.tsx  # Interactive password tester
│   │   └── Quiz.tsx            # Quiz component with auto-grading
│   ├── password-security/      # Password Security module
│   │   └── page.tsx           # Module content and quiz
│   ├── phishing-awareness/     # Phishing Awareness module
│   │   └── page.tsx           # Module content and quiz
│   ├── layout.tsx             # Root layout component
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── public/                    # Static assets
├── .vscode/                   # VS Code workspace settings
│   ├── settings.json         # Editor configuration
│   ├── extensions.json       # Recommended extensions
│   └── launch.json           # Debugging configuration
├── package.json              # Project dependencies
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── next.config.ts           # Next.js configuration
```

## VS Code Setup

### Recommended Extensions

This project includes recommended VS Code extensions for the best development experience:

- **ESLint** - JavaScript/TypeScript linting
- **Prettier** - Code formatting
- **Tailwind CSS IntelliSense** - Autocomplete for Tailwind classes
- **TypeScript** - Enhanced TypeScript support
- **npm IntelliSense** - Autocomplete npm modules
- **Path IntelliSense** - Autocomplete file paths
- **Code Spell Checker** - Spell checking for code

VS Code will prompt you to install these when you open the project.

### Workspace Settings

The project includes pre-configured VS Code settings:

- **Format on Save** - Automatically format code when saving
- **ESLint Auto-fix** - Fix linting issues on save
- **TypeScript IntelliSense** - Enhanced autocomplete
- **Tailwind CSS Support** - Class name suggestions

### Debugging

Use the built-in debug configurations:

1. **Next.js: debug server-side** - Debug server components
2. **Next.js: debug client-side** - Debug in Chrome
3. **Next.js: debug full stack** - Debug both server and client

Access via the Run and Debug panel (Ctrl+Shift+D / Cmd+Shift+D).

## Educational Modules

### Module 1: Password Security

**Learning Objectives:**
- Understand password security fundamentals
- Create strong, unpredictable passwords
- Avoid common password mistakes
- Use password managers effectively

**Interactive Features:**
- Real-time password strength analysis
- Visual feedback with color-coded strength meter
- Crack time estimation
- Personalized suggestions for improvement

**Quiz:** 6 questions covering password best practices

### Module 2: Phishing Awareness

**Learning Objectives:**
- Recognize different types of phishing attacks
- Identify red flags in emails and websites
- Protect personal information
- Respond appropriately to suspected phishing

**Interactive Features:**
- Real-world phishing email examples
- Visual breakdown of red flags
- Protection strategies checklist

**Quiz:** 7 questions testing phishing recognition skills

## Development Guidelines

### Code Style

- Follow TypeScript best practices
- Use functional components with hooks
- Keep components focused and reusable
- Write descriptive variable and function names

### Component Structure

- Use 'use client' directive for interactive components
- Separate concerns (presentation vs. logic)
- Props should have clear TypeScript interfaces
- Include accessibility attributes

### Styling

- Use Tailwind utility classes
- Follow mobile-first responsive design
- Maintain consistent spacing and colors
- Ensure sufficient color contrast

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Considerations

### Privacy
- No user data is collected or stored
- All interactions happen locally in the browser
- No cookies or tracking mechanisms
- No external API calls for user data

### Password Testing
- Passwords entered in the strength meter are never transmitted
- All analysis happens client-side using zxcvbn
- No password data is logged or stored

## Future Enhancements

Potential areas for expansion:
- Additional modules (e.g., Two-Factor Authentication, Safe Browsing)
- Interactive simulations of phishing scenarios
- Certificate of completion
- Progress tracking across sessions (using localStorage)
- Multi-language support

## Contributing

This is an educational project. If you have suggestions for improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is developed as part of a Final Year Project (FYP) for educational purposes.

## Acknowledgments

- **Next.js** - React framework for production
- **Tailwind CSS** - Utility-first CSS framework
- **zxcvbn** - Password strength estimation (Dropbox)
- **Vercel** - Hosting and deployment platform

## Support

For questions or issues related to this project, please open an issue on GitHub.

---

**Built with ❤️ for cybersecurity education**
