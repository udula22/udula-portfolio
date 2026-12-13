import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted fonts: only the weights the design system uses
import '@fontsource/syne/600.css'
import '@fontsource/syne/700.css'
import '@fontsource/syne/800.css'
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