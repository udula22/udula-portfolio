import MainLayout from './layouts/MainLayout.jsx'
import Hero from './sections/Hero.jsx'
import { navLinks } from './data/navigation.js'

export default function App() {
    return (
        <MainLayout>
            <Hero />

            {/* Placeholder sections: replaced one by one in Phase 4 */}
            {navLinks.map((link) => (
                <section
                    key={link.id}
                    id={link.id}
                    className="mx-auto flex min-h-svh max-w-[1240px] items-center px-4 md:px-8"
                >
                    <h2 className="font-display text-h2 font-bold">{link.label} (placeholder)</h2>
                </section>
            ))}
        </MainLayout>
    )
}