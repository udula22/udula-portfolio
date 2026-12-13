import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './styles/global.css'

// Temporary: checks that the design tokens work. Replaced in Phase 4.
function App() {
  return (
      <main className="grid min-h-screen place-items-center p-8">
        <div className="max-w-xl space-y-6">
          <p className="font-mono text-sm text-lilac">// design tokens test</p>
          <h1 className="font-display text-hero font-extrabold">
            Crafting <span className="text-coral">Imagination</span>
          </h1>
          <p className="text-lead text-fg-muted">
            Transforming ideas into interactive digital experiences.
          </p>
          <div className="flex gap-3">
            <button className="rounded-full bg-coral px-6 py-3.5 font-semibold text-on-coral transition duration-200 ease-smooth hover:bg-coral-hover hover:shadow-glow">
              View my work
            </button>
            <button className="rounded-full border border-line-strong px-6 py-3.5 font-medium transition duration-200 hover:border-fg">
              Get in touch
            </button>
          </div>
        </div>
      </main>
  )
}

export default App
