import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Navbar() {
  const { cartItems } = useContext(CartContext);
  const count = cartItems.reduce((s, it) => s + (it.quantity || 0), 0);

  return (
    <nav className="navbar navbar-expand-lg bg-black">
      <div className="container-fluid">
        {/* Left: Brand */}
        <Link
          className="navbar-brand text-white"
          to="/"
          style={{ fontFamily: 'fantasy', fontSize: 30,marginLeft:30,}}
        >
          SHOPPRIX
        </Link>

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

        {/* Center: Nav Links */}
        <div className="collapse navbar-collapse justify-content-center" id="navbarSupportedContent">
          <ul className="navbar-nav mb-2 mb-lg-0 text-center gap-5">
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/products">Products</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/about">About Us</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/contact">Contacts</NavLink>
            </li>
          </ul>
        </div>

        {/* Right: Cart */}
        <div className="d-flex align-items-center">
          <NavLink className="nav-link position-relative" to="/cart" style={{marginRight:70}}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="29"
              height="29"
              fill="white"
              className="bi bi-cart-fill"
              viewBox="0 0 16 16"
            >
              <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 
              3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 
              1 13 12H4a.5.5 0 0 1-.491-.408L2.01 
              3.607 1.61 2H.5a.5.5 0 0 
              1-.5-.5M5 12a2 2 0 1 0 0 
              4 2 2 0 0 0 0-4m7 0a2 2 0 
              1 0 0 4 2 2 0 0 0 0-4m-7 
              1a1 1 0 1 1 0 2 1 1 0 0 
              1 0-2m7 0a1 1 0 1 1 0 2 1 
              1 0 0 1 0-2"/>
            </svg>
            {count > 0 && (
              <span
                className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle"
                style={{ fontSize: '0.7rem' }}
              >
                {count}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

