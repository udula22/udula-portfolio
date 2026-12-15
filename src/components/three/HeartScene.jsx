import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import ShatteredHeart from './ShatteredHeart.jsx'

export default function HeartScene() {
    const wrapperRef = useRef(null)
    const [isVisible, setIsVisible] = useState(true)

    // Watch whether the canvas is on screen at all
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting))
        observer.observe(wrapperRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={wrapperRef} className="size-full">
            <Canvas
                // 'always' = render every frame, 'never' = stop the loop completely
                frameloop={isVisible ? 'always' : 'never'}
                dpr={[1, 2]}
                camera={{ position: [0, 0, 6.2], fov: 35 }}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={0.4} />
                <directionalLight position={[3, 4, 5]} intensity={2.5} />
                <pointLight position={[-3, -1, -2]} intensity={20} color="#ff6b5b" />
                <pointLight position={[3, 2, -3]} intensity={15} color="#b8b5ff" />

                <Suspense fallback={null}>
                    <ShatteredHeart />
                </Suspense>
            </Canvas>
        </div>
    )
}