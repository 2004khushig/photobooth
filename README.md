# Photobooth Frontend

A modern React-based photobooth application built with Vite, featuring a multi-stage user experience for capturing and creating photo strips.

## Features

- **Multi-stage Experience**: Loading screen → Landing page → Camera capture → Photo strip builder
- **Camera Integration**: Real-time camera access for photo capture
- **Photo Strip Creation**: Customizable photo layouts with different colors and patterns
- **Responsive Design**: Built with Tailwind CSS for mobile-first design
- **Fast Development**: Powered by Vite for instant hot module replacement

## Tech Stack

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting and formatting

## Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, icons, etc.
│   ├── components/        # React components
│   │   ├── CameraScreen.jsx    # Camera capture interface
│   │   ├── Landing.jsx         # Welcome/landing page
│   │   ├── LoadingScreen.jsx   # Initial loading screen
│   │   └── StripBuilder.jsx    # Photo strip creation
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
└── eslint.config.js       # ESLint configuration
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## Components Overview

### LoadingScreen
Displays a loading animation while the application initializes.

### Landing
Welcome page with instructions and start button to begin the photobooth experience.

### CameraScreen
Handles camera access, photo capture, and preview. Allows users to take multiple photos for their strip.

### StripBuilder
Final stage where users can arrange their photos into a customizable strip with different layouts, colors, and patterns.

## Browser Support

This application requires modern browser features including:
- Camera API access
- Modern JavaScript (ES6+)
- CSS Grid and Flexbox

Works best in Chrome, Firefox, Safari, and Edge (latest versions).

## Contributing

1. Follow the existing code style
2. Run linting before committing
3. Test camera functionality across different devices
4. Ensure responsive design works on mobile devices
