import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted fonts: only the weights the design system uses
import '@fontsource-variable/geist'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/400.css'

// Our styles come after the fonts so they can use them
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)