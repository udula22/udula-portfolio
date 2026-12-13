import MainLayout from './layouts/MainLayout.jsx'
import { navLinks } from './data/navigation.js'
import { site } from './data/site.js'

function App() {
  return (
      <MainLayout>
        {/* Temporary hero: replaced by the real Hero in 4.2 */}
        <section id="top" className="grid min-h-screen place-items-center px-4">
          <h1 className="font-display text-h2 font-extrabold">
            {site.headline.before} <span className="text-coral">{site.headline.highlight}</span> {site.headline.after}
          </h1>
        </section>

        {/* PLACEHOLDER sections so the nav links have targets */}
        {navLinks.map((link) => (
            <section key={link.id} id={link.id} className="grid min-h-screen place-items-center border-t border-line">
              <h2 className="font-display text-h2 font-bold">
                {link.label} <span className="text-fg-muted">(placeholder)</span>
              </h2>
            </section>
        ))}
      </MainLayout>
  )
}

export default App