import { useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'motion/react'
import { Menu } from 'lucide-react'
import { navLinks } from '../data/navigation.js'
import { site } from '../data/site.js'

export default function Navbar() {
    // scrollY: how far the page has scrolled, tracked efficiently by Motion
    const { scrollY } = useScroll()

    // State: values that, when changed, make React re-render this component
    const [isScrolled, setIsScrolled] = useState(false)
    const [isHidden, setIsHidden] = useState(false)

    // Runs every time scrollY changes
    useMotionValueEvent(scrollY, 'change', (current) => {
        const previous = scrollY.getPrevious() ?? 0
        setIsScrolled(current > 24)                       // pill after 24px
        setIsHidden(current > previous && current > 160)  // hide when scrolling DOWN past 160px
    })

    return (
        <motion.header
            className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
            animate={{ y: isHidden ? '-120%' : '0%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onFocusCapture={() => setIsHidden(false)}   // keyboard users: show it when anything inside gets focus
        >
            <nav
                aria-label="Main"
                className={`mx-auto flex items-center justify-between rounded-full border px-4 py-3 transition-[max-width,background-color,border-color,box-shadow] duration-300 ease-smooth md:px-6 ${
                    isScrolled
                        ? 'max-w-[960px] border-line bg-surface/95 shadow-card'
                        : 'max-w-[1240px] border-transparent'
                }`}
            >
                {/* ...logo, <ul> and button exactly as before... */}
            </nav>
        </motion.header>
    )
}