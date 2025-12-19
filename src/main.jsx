import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// 👇 IMPORT DO REACT QUERY
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// 👇 CRIA O CLIENTE DO REACT QUERY
const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 👇 ENVOLVE O APP COM O PROVIDER */}
    <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
