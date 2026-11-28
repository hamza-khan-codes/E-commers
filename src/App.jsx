import Home from './pages/Home'
import Collection from './pages/Collection'
import ProductDetails from './pages/ProductDetails'
import Checkout from './pages/Checkout'
import Login from "./pages/Login"
import Register from './pages/Register'
import { BrowserRouter } from 'react-router'
import AppRoute from './routes/AppRoute'
export default function App() {
  return (
    <div className='selection:bg-secondary selection:text-secondary-foreground'>
      <BrowserRouter>
        <AppRoute/>
      </BrowserRouter>
    
    </div>
    
  )
}
