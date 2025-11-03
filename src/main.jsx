import './index.css'
import App from './App.jsx'
import { StrictMode } from 'react'
import { Provider } from 'react-redux'
import CartStore from './redux/CartStore.js'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={CartStore}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)
