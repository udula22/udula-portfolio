import { Menu } from 'lucide-react'
import { navLinks } from "../data/navigation.js";
import { site } from "../data/site.js";

export default function Navbar() {
    return (
        <header className="fixed inset-x-0 top-0 z-50">
            <nav
                aria-label="Main"
                className="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-5 md:px-8"
            >
                {/* Logo: first name + coral dot, links back to the top */}
                <a href="#top" className="font-display text-lg font-bold">
                    {site.firstName}
                    <span className="text-coral">.</span>
                </a>

                {/* Desktop links: hidden below 1024px (lg) */}
                <ul className="hidden items-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                className="text-[15px] text-fg-muted transition-colors duration-150 hover:text-fg"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href={site.cvUrl} download className="text-[15px] font-semibold text-coral hover:text-coral-hover">
                            CV
                        </a>
                    </li>
                </ul>

                {/* Mobile menu button: only below lg. It opens the menu in Part D */}
                <button
                    type="button"
                    aria-label="Open menu"
                    className="grid size-11 place-items-center rounded-full border border-line-strong lg:hidden"
                >
                    <Menu size={20} aria-hidden="true" />
                </button>
            </nav>
        </header>
    )
}