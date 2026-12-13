import { ArrowUpRight } from 'lucide-react'
import { site } from './data/site.js'

// Temporary test page. Real sections arrive in Phase 4.
function App() {
  const { headline, roles, lead } = site   // destructuring: pull fields out of the object

  return (
      <main className="grid min-h-screen place-items-center p-8">
        <div className="max-w-3xl space-y-6">
          <p className="font-display text-2xl font-semibold">{site.name}</p>
          <h1 className="font-display text-hero font-extrabold">
            {headline.before} <span className="text-coral">{headline.highlight}</span> {headline.after}
          </h1>
          <p className="font-mono text-sm text-lilac">{roles.join(' · ')}</p>
          <p className="text-lead text-fg-muted">{lead}</p>
          <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3.5 font-semibold text-on-coral transition duration-200 ease-smooth hover:bg-coral-hover hover:shadow-glow"
          >
            View my work
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </main>
  )
}

export default App