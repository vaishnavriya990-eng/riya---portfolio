export const projectsData = [
  {
    id: 'ai-architect',
    number: '01',
    title: 'AI Architect – AI-Powered Architectural Design & Space Planning',
    shortTitle: 'AI Architect',
    category: 'Generative & Spatial AI',
    description:
      'An AI-powered architectural design and space-planning application designed to help users explore architectural layouts, optimize spaces, and develop creative design concepts using intelligent technology.',
    highlights: [
      'AI-assisted architectural design',
      'Intelligent space-planning concepts',
      'Modern interactive design interface',
      'Technology-driven architectural visualization',
    ],
    // Only confirmed / scoped technology & domain tags for this project
    technologies: [
      'Artificial Intelligence',
      'Space Planning',
      'Interactive UI',
      'Architectural Visualization',
    ],
    problemStatement:
      'Early-stage architectural ideation and space planning often require iterative manual drafting before users can visualize how rooms, flow, and spatial proportions work together.',
    objectives: [
      'Assist users in exploring intelligent architectural layout possibilities.',
      'Optimize spatial organization through structured AI-driven workflows.',
      'Provide a clean, interactive interface for visualizing design concepts.',
    ],
    // Add real URLs when available; null renders a clear placeholder state
    githubUrl: null,
    liveDemoUrl: null,
    visualType: 'architect',
  },
  {
    id: 'xray-detection',
    number: '02',
    title: 'AI-Based X-Ray Detection System',
    shortTitle: 'AI X-Ray Detection System',
    category: 'Computer Vision & ML',
    description:
      'An AI and Computer Vision-based project focused on analyzing X-ray images using intelligent image-processing and machine-learning techniques.',
    highlights: [
      'X-ray image processing',
      'Computer Vision integration',
      'AI-based image analysis',
      'Interactive result presentation',
    ],
    technologies: [
      'Python',
      'Computer Vision',
      'Machine Learning',
      'Image Processing',
    ],
    problemStatement:
      'Processing and inspecting grayscale radiographic imagery requires consistent preprocessing, feature extraction, and structured presentation of model outputs.',
    objectives: [
      'Apply Computer Vision preprocessing techniques to standardize X-ray image inputs.',
      'Use Machine Learning techniques to analyze visual patterns in X-ray imagery.',
      'Present analysis outputs clearly through an interactive interface (research/educational prototype, not a clinical diagnostic tool).',
    ],
    githubUrl: null,
    liveDemoUrl: null,
    visualType: 'xray',
  },
];
