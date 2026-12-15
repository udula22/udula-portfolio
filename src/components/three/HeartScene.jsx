import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import ShatteredHeart from './ShatteredHeart.jsx'

export default function HeartScene() {
    return (
        <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 5], fov: 35 }}
            gl={{ antialias: true, alpha: true }}
        >
            {/* Soft base light so the dark side is not pure black */}
            <ambientLight intensity={0.4} />
            {/* Main white "key" light from the top right: makes the facets sparkle */}
            <directionalLight position={[3, 4, 5]} intensity={2.5} />
            {/* Coloured "rim" lights from behind, in your palette */}
            <pointLight position={[-3, -1, -2]} intensity={20} color="#ff6b5b" />
            <pointLight position={[3, 2, -3]} intensity={15} color="#b8b5ff" />

            <Suspense fallback={null}>
                <ShatteredHeart />
            </Suspense>
        </Canvas>
    )
}