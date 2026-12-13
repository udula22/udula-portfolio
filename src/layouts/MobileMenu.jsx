import { motion } from 'motion/react'
import { Download } from 'lucide-react'
import { navLinks } from '../data/navigation.js'
import { site } from '../data/site.js'

const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
}
const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function MobileMenu({ activeId, onNavigate }) {
    return (
        <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg px-6 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
        >
            <motion.nav aria-label="Mobile" variants={listVariants} initial="hidden" animate="visible">
                <ul className="space-y-5">
                    {navLinks.map((link) => {
                        const isActive = activeId === link.id
                        return (
                            <motion.li key={link.id} variants={itemVariants}>
                                <a
                                    href={`#${link.id}`}
                                    onClick={onNavigate}
                                    aria-current={isActive ? 'true' : undefined}
                                    className={`font-display text-5xl font-bold ${
                                        isActive ? 'text-coral underline decoration-2 underline-offset-8' : 'text-fg'
                                    }`}
                                >
                                    {link.label}
                                </a>
                            </motion.li>
                        )
                    })}
                </ul>

                {/* Bottom area: CV button, then social links underneath */}
                <motion.div variants={itemVariants} className="mt-14 flex flex-col items-start gap-6">
                    <a
                        href={site.cvUrl}
                        download
                        onClick={onNavigate}
                        className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 font-semibold transition-colors duration-150 hover:border-fg"
                    >
                        <Download size={18} aria-hidden="true" />
                        Download CV
                    </a>

                    <div className="flex items-center gap-6">
                        {site.socials.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noreferrer"
                                className="text-fg-muted transition-colors duration-150 hover:text-fg"
                            >
                                {social.label}
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        ))}
                    </div>
                </motion.div>
            </motion.nav>
        </motion.div>
    )
}