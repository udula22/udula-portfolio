import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/navigation.js'
import { site } from '../data/site.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import MobileMenu from './MobileMenu.jsx'

const sectionIds = ['top', ...navLinks.map((link) => link.id)]

const HIDE_AFTER = 160   // never hide in the first 160px of the page
const HIDE_TOLERANCE = 10 // px of deliberate downward scroll before hiding
const SHOW_TOLERANCE = 48 // px of deliberate upward scroll before showing

export default function Navbar() {
    const { scrollY } = useScroll()
    const [isScrolled, setIsScrolled] = useState(false)
    const [isHidden, setIsHidden] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const activeId = useActiveSection(sectionIds)

    const menuButtonRef = useRef(null)
    const ignoreHideUntil = useRef(0)
    const direction = useRef('none')   // 'up' or 'down'
    const directionStartY = useRef(0)  // where the current direction began

    useMotionValueEvent(scrollY, 'change', (current) => {
        const previous = scrollY.getPrevious() ?? 0
        setIsScrolled(current > 24)

        if (performance.now() < ignoreHideUntil.current) {
            setIsHidden(false)
            return
        }

        const newDirection = current > previous ? 'down' : current < previous ? 'up' : direction.current
        if (newDirection !== direction.current) {
            direction.current = newDirection
            directionStartY.current = previous   // remember where this direction started
        }

        const distance = Math.abs(current - directionStartY.current)

        if (current < HIDE_AFTER) {
            setIsHidden(false)
        } else if (newDirection === 'down' && distance > HIDE_TOLERANCE) {
            setIsHidden(true)
        } else if (newDirection === 'up' && distance > SHOW_TOLERANCE) {
            setIsHidden(false)
        }
        // otherwise: a tiny jitter or bounce, so change nothing
    })

    function handleNavigate() {
        ignoreHideUntil.current = performance.now() + 1000
        setIsMenuOpen(false)
    }

    useEffect(() => {
        if (!isMenuOpen) return

        const main = document.getElementById('main')
        const desktop = window.matchMedia('(min-width: 1024px)')

        document.body.style.overflow = 'hidden'
        if (main) main.inert = true

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setIsMenuOpen(false)
                menuButtonRef.current?.focus()
            }
        }
        function handleResize(event) {
            if (event.matches) setIsMenuOpen(false)
        }

        window.addEventListener('keydown', handleKeyDown)
        desktop.addEventListener('change', handleResize)

        return () => {
            document.body.style.overflow = ''
            if (main) main.inert = false
            window.removeEventListener('keydown', handleKeyDown)
            desktop.removeEventListener('change', handleResize)
        }
    }, [isMenuOpen])

    return (
        <>
            <motion.header
                className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
                animate={{ y: isHidden && !isMenuOpen ? '-120%' : '0%' }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onFocusCapture={() => setIsHidden(false)}
            >
                <nav
                    aria-label="Main"
                    className={`mx-auto flex items-center justify-between rounded-full border px-4 py-3 transition-[max-width,background-color,border-color,box-shadow] duration-300 ease-smooth md:px-6 ${
                        isScrolled && !isMenuOpen
                            ? 'max-w-[960px] border-line bg-surface/95 shadow-card'
                            : 'max-w-[1240px] border-transparent'
                    }`}
                >
                    <a href="#top" onClick={handleNavigate} className="font-display text-lg font-bold">
                        {site.firstName}
                        <span className="text-coral">.</span>
                    </a>

                    <ul className="hidden items-center gap-8 lg:flex">
                        {navLinks.map((link) => {
                            const isActive = activeId === link.id
                            return (
                                <li key={link.id}>
                                    <a
                                        href={`#${link.id}`}
                                        onClick={handleNavigate}
                                        aria-current={isActive ? 'true' : undefined}
                                        className={`border-b-2 pb-1 text-[15px] transition-colors duration-150 ${
                                            isActive
                                                ? 'border-coral text-fg'
                                                : 'border-transparent text-fg-muted hover:text-fg'
                                        }`}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            )
                        })}
                        <li>
                            <a href={site.cvUrl} download className="text-[15px] font-semibold text-coral hover:text-coral-hover">
                                CV
                            </a>
                        </li>
                    </ul>

                    <button
                        ref={menuButtonRef}
                        type="button"
                        onClick={() => setIsMenuOpen((open) => !open)}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        className="grid size-11 place-items-center rounded-full border border-line-strong lg:hidden"
                    >
                        {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                    </button>
                </nav>
            </motion.header>

            <AnimatePresence>
                {isMenuOpen && <MobileMenu activeId={activeId} onNavigate={handleNavigate} />}
            </AnimatePresence>
        </>
    )
}