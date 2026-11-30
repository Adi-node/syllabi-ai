import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Auth0Provider } from "@auth0/auth0-react";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Auth0Provider
      domain="dev-rr13ed40wg43vff0.us.auth0.com"
      clientId="1ZgGLV0ZWjxcJ6SVJ8saRX2t5ADbJWoP"
      authorizationParams={{ 
        redirect_uri: window.location.origin,
        audience: "https://api.syllabi-ai.com"
      }}
    >
      <App />
    </Auth0Provider>
  </StrictMode>,
)
