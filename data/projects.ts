export type Project = {
    slug: string
    name: string
    tagline: string
    description: string
    image: string
    mobileImage: string
    tags: string[]
    liveUrl: string
    githubUrl: string
    featured: boolean
}

export const projects: Project[] = [
    {
        slug: 'greenmark',
        name: 'GreenMark',
        tagline: 'Eco-Friendly Marketplace',
        description:
            'A multilingual marketplace for discovering, comparing and reviewing sustainable products through clear environmental ratings.',
        image: '/projects/greenmark.png',
        mobileImage: '/projects/mobile/greenmark.png',
        tags: ['Next.js', 'TypeScript', 'Supabase'],
        liveUrl: 'https://greenmarkuz.vercel.app',
        githubUrl: 'https://github.com/Ahmadjonuz/greenmark',
        featured: true,
    },
    {
        slug: 'uzb-ai',
        name: 'UZB AI',
        tagline: 'Uzbek AI Assistant',
        description:
            'An intelligent Uzbek-language assistant designed to provide a simple, accessible and responsive conversational experience.',
        image: '/projects/uzb-ai.png',
        mobileImage: '/projects/mobile/uzb-ai.png',
        tags: ['Next.js', 'AI', 'Authentication'],
        liveUrl: 'https://uzb-ai.vercel.app',
        githubUrl: 'https://github.com/Ahmadjon7/UZB-AI',
        featured: true,
        // UZB AI
    },
    {
        slug: 'uz-weather',
        name: 'UZ Weather',
        tagline: 'Real-Time Weather Experience',
        description:
            'A responsive weather application for searching locations and viewing clear, up-to-date weather information.',
        // UZ Weather
        mobileImage: '/projects/mobile/uz-weather.png',
        image: '/projects/uz-weather.png',
        tags: ['Next.js', 'TypeScript', 'Weather API'],
        liveUrl: 'https://uz-weather-app.vercel.app',
        githubUrl: 'https://github.com/Ahmadjonuz/weather-app',
        featured: true,
    },
    {
        slug: 'bookverse',
        name: 'BookVerse',
        tagline: 'Digital Bookstore',
        description:
            'An online bookstore for discovering, searching and purchasing books through a clean and intuitive interface.',
        // BookVerse
        mobileImage: '/projects/mobile/bookverse.png',
        image: '/projects/bookverse.png',
        tags: ['Next.js', 'Supabase', 'E-commerce'],
        liveUrl: 'https://bookstore-seven-phi.vercel.app',
        githubUrl: 'https://github.com/Ahmadjonuz/bookstore',
        featured: false,
    },
    {
        slug: 'carinfo',
        name: 'CarInfo',
        tagline: 'Automotive Discovery Platform',
        description:
            'An interactive automotive catalog for exploring, filtering and comparing premium car brands and models.',
        // CarInfo
        mobileImage: '/projects/mobile/carinfo.png',
        image: '/projects/carinfo.png',
        tags: ['Next.js', 'TypeScript', 'Catalog'],
        liveUrl: 'https://cars-info-uz.vercel.app',
        githubUrl: 'https://github.com/Ahmadjonuz/cars-info',
        featured: false,
    },
    {
        slug: 'vision-vogue',
        name: 'VisionVogue',
        tagline: 'Modern Eyewear Store',
        description:
            'A stylish eyewear storefront with product browsing, favorites, cart functionality and a responsive shopping experience.',
        // VisionVogue
        mobileImage: '/projects/mobile/vision-vogue.png',
        image: '/projects/vision-vogue.png',
        tags: ['React', 'E-commerce', 'Responsive'],
        liveUrl: 'https://glasses-uz.vercel.app',
        githubUrl: 'https://github.com/Ahmadjonuz/glasses-',
        featured: false,
    },
]