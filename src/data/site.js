// Site-wide content. Components read from here, so text changes never touch JSX.
export const site = {
    name: 'Udula Liyanaarachchi',
    firstName: 'Udula',
    cvUrl: '/cv/Udula_Liyanaarachchi_CV.pdf', // PLACEHOLDER: file added later to public/cv/
    headline: { before: 'Crafting', highlight: 'Imagination', after: 'Across Dimensions.' },
    roles: [
        { label: 'Creative Developer', category: 'web' },
        { label: 'Game Developer', category: 'games' },
        { label: '3D Artist', category: '3d' },
    ],
    lead: 'Transforming ideas into interactive digital experiences.',
    email: 'udulaliyanaarachchi2004@gmail.com',
    socials: [
        { label: 'GitHub', href: 'https://github.com/udula22' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/udula-liyanaarachchi' },
    ],
}