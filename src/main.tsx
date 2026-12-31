import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
createRoot(root).render(<StrictMode><App /></StrictMode>)

// The Tailwind CDN build styles the page after React renders. Reveal the page once a
// utility class has taken effect, or after 3s if the CDN is unreachable.
const probe = document.createElement('div')
probe.className = 'hidden'
document.body.append(probe)
const started = performance.now()
const timer = setInterval(() => {
  if (getComputedStyle(probe).display !== 'none' && performance.now() - started < 3000) return
  clearInterval(timer)
  probe.remove()
  document.documentElement.classList.add('ready')
}, 16)
