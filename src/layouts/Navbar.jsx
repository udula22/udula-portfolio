import { useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'motion/react'
import { Menu } from 'lucide-react'
import { navLinks } from '../data/navigation.js'
import { site } from '../data/site.js'
import { useActiveSection } from '../hooks/useActiveSection.js'

// Created ONCE, outside the component, so it is the same array on every render.
// 'top' is included so no link is highlighted while you are on the hero.
const sectionIds = ['top', ...navLinks.map((link) => link.id)]

export default function Navbar() {
    const { scrollY } = useScroll()
    const [isScrolled, setIsScrolled] = useState(false)
    const [isHidden, setIsHidden] = useState(false)
    const activeId = useActiveSection(sectionIds)

    useMotionValueEvent(scrollY, 'change', (current) => {
        const previous = scrollY.getPrevious() ?? 0
        setIsScrolled(current > 24)
        setIsHidden(current > previous && current > 160)
    })

    return (
        <motion.header
            className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
            animate={{ y: isHidden ? '-120%' : '0%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onFocusCapture={() => setIsHidden(false)}
        >
            <nav
                aria-label="Main"
                className={`mx-auto flex items-center justify-between rounded-full border px-4 py-3 transition-[max-width,background-color,border-color,box-shadow] duration-300 ease-smooth md:px-6 ${
                    isScrolled
                        ? 'max-w-[960px] border-line bg-surface/95 shadow-card'
                        : 'max-w-[1240px] border-transparent'
                }`}
            >
                <a href="#top" className="font-display text-lg font-bold">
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
                    type="button"
                    aria-label="Open menu"
                    className="grid size-11 place-items-center rounded-full border border-line-strong lg:hidden"
                >
                    <Menu size={20} aria-hidden="true" />
                </button>
            </nav>
        </motion.header>
    )
}