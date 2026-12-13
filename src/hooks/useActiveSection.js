import { useEffect, useState } from 'react'

// Returns the id of the section currently in the middle of the screen.
export function useActiveSection(ids) {
    const [activeId, setActiveId] = useState(null)

    useEffect(() => {
        // Find the section elements on the page
        const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
        if (sections.length === 0) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveId(entry.target.id)
                })
            },
            // Shrink the "viewport" to a thin band 45-50% down the screen:
            // a section is active when it crosses that band.
            { rootMargin: '-45% 0px -50% 0px' }
        )

        sections.forEach((section) => observer.observe(section))

        // Cleanup: runs when the component is removed (or ids change)
        return () => observer.disconnect()
    }, [ids])

    return activeId
}