import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { Billboard, Float, useGLTF } from '@react-three/drei'
import { useReducedMotion } from 'motion/react'

const MODEL_URL = '/models/shattered-heart.glb'
const SPREAD_IDLE = 0.06 // how far the shards sit apart at rest
const SPREAD_HOVER = 0.2 // how far they drift apart on hover
const CORE_GLOW = 1.2 // core brightness. Above ~1.5 the colour burns out to flat white
const FIT_WIDTH = 3 // scene units the open, rotating heart needs across

// Draws a soft coral circle onto a small canvas and turns it into a texture
function createGlowTexture() {
    const size = 128
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    gradient.addColorStop(0, 'rgba(255, 107, 91, 1)')
    gradient.addColorStop(0.35, 'rgba(255, 107, 91, 0.45)')
    gradient.addColorStop(1, 'rgba(255, 107, 91, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)

    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
}

export default function ShatteredHeart() {
    const { scene } = useGLTF(MODEL_URL)
    const reduceMotion = useReducedMotion()

    // How wide the visible 3D area is (in scene units) at the heart's position.
    // Shrink the heart only when the canvas is narrower than it needs.
    const viewport = useThree((state) => state.viewport)
    const fit = Math.min(1, viewport.width / FIT_WIDTH)

    const tiltRef = useRef(null) // outer group: leans toward the mouse
    const spinRef = useRef(null) // inner group: slow rotation
    const glowRef = useRef(null)
    const coreMaterialRef = useRef(null) // NEW: the core's material, which we change every frame
    const pointer = useRef({ x: 0, y: 0 })
    const spread = useRef(SPREAD_IDLE)
    const [hovered, setHovered] = useState(false)

    // Find the shards and the core once. Remember each shard's starting position
    // and the direction it should move in (outward from the centre).
    const { shards, core } = useMemo(() => {
        const shards = []
        let core = null
        scene.children.forEach((object) => {
            // Store the original position only once, so hot reloads do not make it drift
            if (!object.userData.origin) object.userData.origin = object.position.clone()
            if (object.name.startsWith('Shard')) {
                const origin = object.userData.origin
                shards.push({ object, origin, direction: origin.clone().normalize() })
            } else if (object.name === 'Core') {
                core = object
            }
        })
        return { shards, core }
    }, [scene])

    // NEW: put the core's material in a ref after render, so useFrame may change it
    useEffect(() => {
        coreMaterialRef.current = core?.material ?? null
    }, [core])

    // CHANGED: inline arrow function, as the hooks lint rule expects
    const glowTexture = useMemo(() => createGlowTexture(), [])
    useEffect(() => () => glowTexture.dispose(), [glowTexture]) // free GPU memory on unmount

    // Hover only makes sense on devices with a mouse
    const canHover = useMemo(() => window.matchMedia('(hover: hover)').matches, [])

    // Track the mouse across the whole window, not just over the canvas
    useEffect(() => {
        const onMove = (event) => {
            pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
            pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        return () => window.removeEventListener('pointermove', onMove)
    }, [])

    useFrame((state, delta) => {
        const time = state.clock.elapsedTime
        const animate = !reduceMotion

        // 1. Spread the shards
        let target = SPREAD_IDLE
        if (animate) {
            target = canHover
                ? hovered ? SPREAD_HOVER : SPREAD_IDLE
                : SPREAD_IDLE + 0.08 * ((Math.sin(time * 0.8) + 1) / 2) // phones: slow breathing
        }
        spread.current = THREE.MathUtils.damp(spread.current, target, 4, delta)
        for (const shard of shards) {
            shard.object.position.copy(shard.origin).addScaledVector(shard.direction, spread.current)
        }

        // 2. Heartbeat: short bright peaks instead of a smooth wave
        const beat = animate ? 1 + 0.3 * Math.pow((Math.sin(time * 2.2) + 1) / 2, 6) : 1
        const coreMaterial = coreMaterialRef.current // CHANGED: go through the ref
        if (coreMaterial) coreMaterial.emissiveIntensity = CORE_GLOW * beat
        if (glowRef.current) {
            glowRef.current.material.opacity = Math.min(1, (0.45 + spread.current) * beat)
        }

        // 3. Slow spin, and a gentle lean toward the mouse
        if (animate && spinRef.current) spinRef.current.rotation.y += delta * 0.25
        if (tiltRef.current) {
            const tilt = tiltRef.current.rotation
            tilt.x = THREE.MathUtils.damp(tilt.x, animate ? -pointer.current.y * 0.25 : 0, 3, delta)
            tilt.y = THREE.MathUtils.damp(tilt.y, animate ? pointer.current.x * 0.4 : 0, 3, delta)
        }
    })

    return (
        <group ref={tiltRef} scale={fit}>
            <Float speed={reduceMotion ? 0 : 1.5} rotationIntensity={0.2} floatIntensity={0.6}>
                <group
                    ref={spinRef}
                    onPointerOver={(event) => {
                        event.stopPropagation()
                        setHovered(true)
                    }}
                    onPointerOut={() => setHovered(false)}
                >
                    <primitive object={scene} />

                    {/* Fake glow: a soft coral square at the core that always faces the camera */}
                    <Billboard position={core ? core.position : [0, 0, 0]}>
                        <mesh ref={glowRef} raycast={() => null}>
                            <planeGeometry args={[2.4, 2.4]} />
                            <meshBasicMaterial
                                map={glowTexture}
                                transparent
                                depthWrite={false}
                                blending={THREE.AdditiveBlending}
                                toneMapped={false}
                            />
                        </mesh>
                    </Billboard>
                </group>
            </Float>
        </group>
    )
}

useGLTF.preload(MODEL_URL)