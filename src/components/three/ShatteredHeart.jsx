import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, useGLTF } from '@react-three/drei'
import { useReducedMotion } from 'motion/react'

const MODEL_URL = '/models/shattered-heart.glb'

export default function ShatteredHeart() {
    // Loads the .glb (and caches it). While loading, React "suspends" this component.
    const { scene } = useGLTF(MODEL_URL)
    const groupRef = useRef(null)
    const reduceMotion = useReducedMotion()

    // Runs on every frame (about 60 times a second)
    useFrame((_, delta) => {
        if (reduceMotion || !groupRef.current) return
        // delta = seconds since the last frame, so the speed is the same on 60Hz and 144Hz screens
        groupRef.current.rotation.y += delta * 0.25
    })

    return (
        <Float speed={reduceMotion ? 0 : 1.5} rotationIntensity={0.2} floatIntensity={0.6}>
            <group ref={groupRef}>
                <primitive object={scene} />
            </group>
        </Float>
    )
}

// Start downloading the model as soon as this file is loaded
useGLTF.preload(MODEL_URL)