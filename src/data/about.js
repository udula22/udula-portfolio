// Text for the About section. Parts with a category are coloured and linked to a card.
export const about = {
    statement: [
        { text: "I'm Udula Liyanaarachchi, a creative developer from Sri Lanka studying Computer Science. From" },
        { text: 'playable worlds in Unreal and Unity', category: 'games' },
        { text: 'to' },
        { text: '3D scenes in Blender', category: '3d' },
        { text: 'and' },
        { text: 'websites that move,', category: 'web' },
        { text: 'I build things people can explore, not just look at.' },
    ],
    disciplines: [
        {
            category: 'games',
            description: 'Level layout, puzzles and playable characters, from first sketch to a build you can play.',
            tools: ['Unreal Engine 5', 'Blueprints', 'Unity', 'C#'],
        },
        {
            category: '3d',
            description: 'Low-poly models and game assets, ready for engines and the web.',
            tools: ['Blender', 'glTF', 'Photoshop'],
        },
        {
            category: 'web',
            description: 'Interactive, animated interfaces that feel as good as they look.',
            tools: ['React', 'GSAP', 'Node.js', 'Figma'],
        },
    ],
}