import { ArrowRight } from 'lucide-react'
import { site } from '../data/site.js'
import { categories } from '../data/categories.js'

export default function Hero() {
    const { name, headline, roles, lead } = site

    return (
        <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
            <div className="mx-auto grid min-h-svh max-w-[1240px] items-center gap-12 px-4 pb-16 pt-32 md:px-8 lg:grid-cols-12 lg:gap-8">
                {/* Left: text (7 of 12 columns on desktop) */}
                <div className="lg:col-span-7">
                    <p className="font-display text-lg font-medium text-fg-muted md:text-xl">{name}</p>

                    <h1
                        id="hero-title"
                        className="mt-4 font-display text-hero font-semibold tracking-[-0.04em]"
                    >
                        {headline.before}{' '}
                        <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-coral">
              {headline.highlight}
            </span>{' '}
                        {headline.after}
                    </h1>

                    {/* Roles: colour-coded legend. Colours come from data/categories.js */}
                    <ul
                        aria-label="Roles"
                        className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-[15px] font-medium text-fg"
                    >
                        {roles.map((role) => (
                            <li key={role.label} className="flex items-center gap-2">
                <span
                    aria-hidden="true"
                    className={`size-2 rounded-[2px] ${categories[role.category].swatch}`}
                />
                                {role.label}
                            </li>
                        ))}
                    </ul>

                    <p className="mt-6 max-w-[52ch] text-lead text-fg-muted">{lead}</p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <a
                            href="#work"
                            className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-semibold text-on-coral transition-colors duration-150 hover:bg-coral-hover"
                        >
                            View my work
                            <ArrowRight size={18} aria-hidden="true" />
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center rounded-full border border-line-strong px-6 py-3 font-semibold text-fg transition-colors duration-150 hover:border-fg"
                        >
                            Get in touch
                        </a>
                    </div>
                </div>

                {/* Right: reserved space for the 3D heart (5 of 12 columns) */}
                <div aria-hidden="true" className="relative h-[320px] sm:h-[420px] lg:col-span-5 lg:h-[560px]">
                    {/* PLACEHOLDER: replaced by the Shattered Heart canvas in Part C */}
                    <div className="flex h-full items-center justify-center rounded-[28px] border border-dashed border-line-strong font-mono text-sm text-fg-muted">
                        3D model (placeholder)
                    </div>
                </div>
            </div>
        </section>
    )
}