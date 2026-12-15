import { lazy, Suspense, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { site } from '../data/site.js'
import { categories } from '../data/categories.js'
import HeroGlow from '../components/HeroGlow.jsx'

// Plugins must be registered once before use
gsap.registerPlugin(useGSAP, SplitText)

// Load the 3D scene (and all of three.js) as a separate file, only when the hero needs it
const HeartScene = lazy(() => import('../components/three/HeartScene.jsx'))

export default function Hero() {
    const { name, headline, roles, lead } = site

    // Refs give us direct access to the real DOM elements
    const sectionRef = useRef(null)
    const nameRef = useRef(null)
    const titleRef = useRef(null)

    useGSAP(
        (context) => {
            const nameEl = nameRef.current
            const titleEl = titleRef.current
            const fadeEls = sectionRef.current.querySelectorAll('[data-hero-fade]')

            const mm = gsap.matchMedia()

            // Only animate for people who have NOT asked for reduced motion
            mm.add('(prefers-reduced-motion: no-preference)', () => {
                let cancelled = false

                // Hide everything before the first paint, so the finished text never flashes
                gsap.set(titleEl, { autoAlpha: 0 })
                gsap.set([nameEl, ...fadeEls], { autoAlpha: 0, y: 16 })

                // Wait for the web fonts, because line breaks depend on them
                document.fonts.ready.then(() => {
                    if (cancelled) return

                    context.add(() => {
                        SplitText.create(titleEl, {
                            type: 'lines,words',
                            mask: 'lines',
                            autoSplit: true, // re-split on resize or font change
                            onSplit(self) {
                                // Give each line mask a little room, so the italic and "g" tails are not cut off
                                gsap.set(self.masks, {
                                    paddingBottom: '0.12em',
                                    marginBottom: '-0.12em',
                                    paddingRight: '0.08em',
                                    marginRight: '-0.08em',
                                })

                                // Returning the timeline links it to this split:
                                // after a re-split it jumps to the same progress instead of replaying
                                return gsap
                                    .timeline({ defaults: { ease: 'power4.out' } })
                                    .to(nameEl, { autoAlpha: 1, y: 0, duration: 0.6 })
                                    .set(titleEl, { autoAlpha: 1 }, 0.1)
                                    .from(self.words, { yPercent: 110, duration: 1, stagger: 0.08 }, 0.1)
                                    .to(fadeEls, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, '-=0.5')
                            },
                        })
                    })
                })

                return () => {
                    cancelled = true
                }
            })
        },
        { scope: sectionRef },
    )

    return (
        <section ref={sectionRef} id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
            <HeroGlow />
            <div className="mx-auto grid min-h-svh max-w-[1240px] items-center gap-12 px-4 pb-16 pt-32 md:px-8 lg:grid-cols-12 lg:gap-8">
                {/* Left: text (7 of 12 columns on desktop) */}
                <div className="lg:col-span-7">
                    <p ref={nameRef} className="font-display text-lg font-medium text-fg-muted md:text-xl">
                        {name}
                    </p>

                    <h1
                        ref={titleRef}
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
                        data-hero-fade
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

                    <p data-hero-fade className="mt-6 max-w-[52ch] text-lead text-fg-muted">
                        {lead}
                    </p>

                    <div data-hero-fade className="mt-10 flex flex-wrap gap-4">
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

                {/* Right: the Shattered Heart (decorative, so hidden from screen readers) */}
                <div aria-hidden="true" className="relative h-[320px] sm:h-[420px] lg:col-span-5 lg:h-[560px]">
                    {/* NEW: the canvas extends 64px above and below the column,
                        so the glow can fade out instead of being cut off at the edge */}
                    <div className="absolute -inset-y-16 inset-x-0">
                        <Suspense fallback={null}>
                            <HeartScene />
                        </Suspense>
                    </div>
                </div>
            </div>
        </section>
    )
}