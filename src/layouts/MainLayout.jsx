import { MotionConfig } from 'motion/react'
import Navbar from './Navbar.jsx'

export default function MainLayout({ children }) {
    return (
        // reducedMotion="user": if the visitor's OS asks for less motion,
        // every Motion animation inside skips movement automatically.
        <MotionConfig reducedMotion="user">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-coral focus:px-5 focus:py-3 focus:font-semibold focus:text-on-coral"
            >
                Skip to content
            </a>
            <Navbar />
            <main id="main">{children}</main>
            <div aria-hidden="true" className="film-grain" />
        </MotionConfig>
    )
}