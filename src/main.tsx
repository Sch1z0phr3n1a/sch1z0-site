import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// styles load with the desktop (src/os/os.css)
import App from './App'
import { reloadOnce } from './lib/chunkReload'

// a tab left open across a deploy asks for files that are gone: reload once to fetch the new build
window.addEventListener('vite:preloadError', (event) => {
  if (reloadOnce()) event.preventDefault()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
