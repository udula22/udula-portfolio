import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { about } from '../data/about.js'
import { categories } from '../data/categories.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Turn the statement parts into one flat list of words. Each word remembers its category.
const words = about.statement.flatMap((part) =>
    part.text.split(' ').map((word) => ({ word, category: part.category })),
)

const STEP = 0.5 // timeline gap between words: smaller = words light up closer together

export default function About() {
    const sectionRef = useRef(null)
    const statementRef = useRef(null)

    useGSAP(
        () => {
            const mm = gsap.matchMedia()

            // Reduced motion: skip all of this, so every word and card is simply shown
            mm.add('(prefers-reduced-motion: no-preference)', () => {
                const wordEls = gsap.utils.toArray('[data-word]', statementRef.current)

                // One timeline, driven by scroll position instead of time
                const timeline = gsap.timeline({
                    defaults: { ease: 'none' },
                    scrollTrigger: {
                        trigger: statementRef.current,
                        start: 'top 80%', // begin when the top of the text is 80% down the screen
                        end: 'bottom 40%', // finish when its bottom reaches 40%
                        scrub: 0.5, // follow the scrollbar, with half a second of smoothing
                    },
                })

                // Each word goes from dim to fully lit, one after another
                wordEls.forEach((el, index) => {
                    timeline.fromTo(el, { opacity: 0.15 }, { opacity: 1, duration: 1 }, index * STEP)
                })

                // Each card wakes up at the moment the last word of its phrase lights up
                about.disciplines.forEach(({ category }) => {
                    const lastWord = words.findLastIndex((w) => w.category === category)
                    const card = sectionRef.current.querySelector(`[data-card="${category}"]`)
                    const ring = card.querySelector('[data-ring]')
                    const at = lastWord * STEP

                    timeline
                        .fromTo(card, { opacity: 0.35, y: 16 }, { opacity: 1, y: 0, duration: 2 }, at)
                        .fromTo(ring, { opacity: 0 }, { opacity: 0.6, duration: 2 }, at)
                })
            })
        },
        { scope: sectionRef },
    )

    return (
        <section
            ref={sectionRef}
            id="about"
            aria-labelledby="about-title"
            className="mx-auto max-w-[1240px] scroll-mt-24 px-4 py-32 md:px-8"
        >
            <h2 id="about-title" className="font-mono text-[13px] uppercase tracking-[0.04em] text-lilac">
                About
            </h2>

            {/* The statement: every word is its own span so it can light up separately */}
            <p
                ref={statementRef}
                className="mt-6 max-w-[28ch] font-display text-[clamp(1.75rem,1rem+2.6vw,2.75rem)] font-medium leading-[1.18] tracking-[-0.03em]"
            >
                {words.map(({ word, category }, index) => (
                    <span key={index} data-word className={category ? categories[category].text : 'text-fg'}>
                        {word}{' '}
                    </span>
                ))}
            </p>

            {/* One card per discipline */}
            <ul className="mt-16 grid gap-4 md:grid-cols-3">
                {about.disciplines.map(({ category, description, tools }, index) => {
                    const { label, swatch, ring } = categories[category]
                    return (
                        <li
                            key={category}
                            data-card={category}
                            className="relative rounded-[20px] border border-line bg-surface p-7"
                        >
                            {/* Coloured outline that fades in when the card is "lit" */}
                            <span
                                data-ring
                                aria-hidden="true"
                                className={`pointer-events-none absolute -inset-px rounded-[20px] border opacity-0 ${ring}`}
                            />

                            <span className="font-mono text-[13px] text-line-strong">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <h3 className="mt-4 flex items-center gap-2 font-display text-[22px] font-semibold tracking-[-0.02em]">
                                <span aria-hidden="true" className={`size-2 rounded-[2px] ${swatch}`} />
                                {label}
                            </h3>
                            <p className="mt-2 text-[15px] text-fg-muted">{description}</p>

                            <ul aria-label={`${label} tools`} className="mt-5 flex flex-wrap gap-1.5">
                                {tools.map((tool) => (
                                    <li
                                        key={tool}
                                        className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-fg-muted"
                                    >
                                        {tool}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}