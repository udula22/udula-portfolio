import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const GLOW_SIZE = 640 // px. Big and faint reads as "light", small and strong reads as a "blob"
const SPRING = { stiffness: 60, damping: 20 } // lower stiffness = lazier follow

export default function HeroGlow() {
    const containerRef = useRef(null)
    const reduceMotion = useReducedMotion()

    // Motion values update the element directly, without re-rendering React on every mouse move
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const smoothX = useSpring(x, SPRING)
    const smoothY = useSpring(y, SPRING)

    useEffect(() => {
        const container = containerRef.current
        const rect = container.getBoundingClientRect()

        // Start behind the heart (right side). jump() moves instantly, with no animation
        x.jump(rect.width * 0.72)
        y.jump(rect.height * 0.55)
        smoothX.jump(rect.width * 0.72)
        smoothY.jump(rect.height * 0.55)

        // No following on touch screens or for reduced motion: the glow just stays put
        const canHover = window.matchMedia('(hover: hover)').matches
        if (reduceMotion || !canHover) return

        const onMove = (event) => {
            const box = container.getBoundingClientRect()
            x.set(event.clientX - box.left)
            y.set(event.clientY - box.top)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        return () => window.removeEventListener('pointermove', onMove)
    }, [reduceMotion, x, y, smoothX, smoothY])

    return (
        <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <motion.div
                className="absolute left-0 top-0 rounded-full"
                style={{
                    x: smoothX,
                    y: smoothY,
                    width: GLOW_SIZE,
                    height: GLOW_SIZE,
                    marginLeft: -GLOW_SIZE / 2, // centre the circle on the pointer
                    marginTop: -GLOW_SIZE / 2,
                    background: `
                        radial-gradient(circle at 42% 42%, color-mix(in srgb, var(--color-coral) 14%, transparent), transparent 55%),
                        radial-gradient(circle at 60% 62%, color-mix(in srgb, var(--color-lilac) 12%, transparent), transparent 55%)`,
                }}
            />
        </div>
    )
}