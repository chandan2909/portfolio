// Projects shown on the site, in this order.
// featured: true gives the project a screenshot and a full write-up; the rest are listed in one line each under "Also".
// image: a file in public/assets (a 1200x630 PNG fills the frame best). Only featured projects show it.
// links: shown in this order. Leave out a live link for projects without a live site.
export const PROJECTS = [
    {
        id: 'kodbank',
        title: 'KodBank',
        featured: true,
        description: 'Bank management system with card and PIN login, BCrypt hashing, OTP verification and a three-attempt lockout via Spring Security and JWT. Role-based admin panel, transfers with a full audit trail, PDF statements and account freeze.',
        image: '/assets/projects/kodbank.png',
        stack: ['Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'React'],
        links: [
            { label: 'Source', href: 'https://github.com/chandan2909/kodbank' },
        ],
    },
    {
        id: 'kodcart',
        title: 'KodCart',
        featured: true,
        description: 'E-commerce application: a React storefront on a Spring Boot REST API, built with JPA/Hibernate and MySQL, with JWT authentication and Razorpay payments.',
        image: '/assets/projects/kodcart.png',
        stack: ['Spring Boot', 'JPA/Hibernate', 'JWT', 'MySQL', 'Razorpay', 'React'],
        links: [
            { label: 'Backend', href: 'https://github.com/chandan2909/kodcart-backend' },
            { label: 'Frontend', href: 'https://github.com/chandan2909/kodcart-frontend' },
        ],
    },
    {
        id: 'kodemy',
        title: 'Kodemy',
        featured: true,
        description: 'Learning management system: course catalogue, video lectures, progress tracking and an AI chat assistant, on an Express and MySQL REST API.',
        image: '/assets/projects/kodemy.png',
        stack: ['Node.js', 'Express', 'MySQL', 'REST', 'React'],
        links: [
            { label: 'Live site', href: 'https://kodemy.chandanpathak.me/' },
            { label: 'Source', href: 'https://github.com/chandan2909/lms-frontend' },
        ],
    },
    {
        id: 'atm',
        title: 'ATM Interface',
        description: 'Java Swing ATM simulator with secure transactions; KodBank grew out of it.',
        stack: ['Java', 'Swing'],
        links: [
            { label: 'Source', href: 'https://github.com/chandan2909/Atm-manage' },
        ],
    },
    {
        id: 'portfolio',
        title: 'This site',
        description: 'React and Vite, with a serverless contact endpoint.',
        stack: ['React', 'Vite', 'Tailwind'],
        links: [
            { label: 'Source', href: 'https://github.com/chandan2909/portfolio' },
        ],
    },
];
