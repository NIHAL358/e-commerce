import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CartContext } from '../context/CartContext';
import { useContext } from 'react';
export default function Navbar() {
  const { cartItems } = useContext(CartContext);
  const count = cartItems.reduce((s, it) => s + (it.quantity || 0), 0);
  return (
    <nav className="navbar navbar-expand-lg bg-black" >
      <div className="container-fluid" style={{gap:"500px"}}>
        <Link className="navbar-brand text-white" to="/">SHOPPRIX</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ">
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="products">
                Products
              </NavLink>
              
            </li>
            <li className="nav-item" >
              <NavLink className="nav-link text-white" to="/about">About Us</NavLink>
            </li>
            
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="contact">
               Contacts
              </NavLink>
              </li>
              <li className='nav-item'><NavLink className="nav-link" to="/cart"><svg xmlns="http://www.w3.org/2000/svg" width="29" height="29" fill="white" class="bi bi-cart-fill" viewBox="0 0 16 16" cla>
  <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
</svg> <li className="nav-item position-relative ms-3">
                {count > 0 && (
                <span className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle" style={{marginTop:"-22px"}}>
                  {count}
                </span>
              )}
            </li></NavLink></li>
          </ul>
          
        </div>
      </div>
    </nav>
  )
}
