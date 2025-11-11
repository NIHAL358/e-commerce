import {BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AboutUs from './pages/AboutUs';
import Contacts from './pages/Contacts';
import ProductCard from './components/ProductCard';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';



function App() {
  return (
    <Router>
  <Navbar/>
  <div style={{minHeight:"100vh"}}>
  <Routes>
    <Route path='/'element={<Home/>}/>
    <Route path='/productcard'element={<ProductCard/>}/>
    <Route path='/product/:id' element={<ProductDetail/>}/>
    <Route path='/about' element={<AboutUs/>}/>
    <Route path='/contact' element={<Contacts/>}/>
    <Route path='/about' element={<AboutUs/>}/>
    <Route path='/products' element={<Products/>}/>
    <Route path='/cart' element={<Cart/>}/>
    
  </Routes>
  </div>
  <Footer/>
    </Router>
 

  )
}

export default App;
