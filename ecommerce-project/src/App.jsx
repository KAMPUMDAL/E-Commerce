import axios from 'axios';
import {useEffect , useState} from 'react';
import {Routes , Route} from 'react-router'
import './App.css'
import { HomePage } from './Pages/home/HomePage'
import { CheckoutPage } from './Pages/checkout/CheckoutPage';
import {OrdersPage} from './Pages/OrdersPage';
import { TrackingPage } from './Pages/TrackingPage';


function App() {
      const [cart , setCart] = useState([])
      const loadCart = async()=>{
            const response = await axios.get('/api/cart-items?expand=product')
            setCart(response.data);

            };

      useEffect(()=>{
         loadCart();
      },[])

  return (
    <Routes>
      <Route path="/" element={<HomePage cart={cart} loadCart={loadCart}/>}/>
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart}/>}/>
      <Route path ="orders" element={<OrdersPage cart={cart} loadCart={loadCart}/>}></Route>
      <Route path = "tracking" element={<TrackingPage/>}></Route>
    
    </Routes>
    
   
  )
}

export default App
