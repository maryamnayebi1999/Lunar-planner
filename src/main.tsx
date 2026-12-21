import { createRoot } from 'react-dom/client'
import { Provider } from './store'
import App from './App'
import './style.css'
if('serviceWorker' in navigator&&import.meta.env.PROD)navigator.serviceWorker.register('sw.js').catch(()=>{})
createRoot(document.getElementById('root')!).render(<Provider><App/></Provider>)
