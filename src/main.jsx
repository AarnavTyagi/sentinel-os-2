import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import './styles/variables.css'
import './styles/theme.css'
import './styles/globals.css'
import './styles/animations.css'
import './assets/fonts/fonts.css'

createRoot(document.getElementById('root')).render(<App />)