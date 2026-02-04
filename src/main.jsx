import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

// Toggle a `mouse-down` class on the document body while left mouse button is held
function _handleGlobalMouseDown(e) {
  if (e.button === 0) document.body.classList.add('mouse-down')
}
function _handleGlobalMouseUp() {
  document.body.classList.remove('mouse-down')
}
document.addEventListener('mousedown', _handleGlobalMouseDown)
document.addEventListener('mouseup', _handleGlobalMouseUp)
document.addEventListener('mouseleave', _handleGlobalMouseUp)
window.addEventListener('blur', _handleGlobalMouseUp)
document.addEventListener('touchstart', () => document.body.classList.add('mouse-down'), { passive: true })
document.addEventListener('touchend', _handleGlobalMouseUp)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
