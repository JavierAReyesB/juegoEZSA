import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/page'
import './index.css'

// Import testing utilities for development
if (import.meta.env.DEV) {
  import('./domain/utils/progressiveTestUtils');
  import('./features/games/fill/shuffleTests');
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)