import { Link } from 'react-router-dom'
import logo from '../assets/img/logo.webp'

function Navbar() {
  return (
    <>
      <div className="bg-dark text-white py-2 px-4">
        <div className="container-fluid d-flex justify-content-between align-items-center flex-wrap">

          <div className="d-flex align-items-center gap-4 flex-wrap" style={{ fontSize: '14px' }}>
            <div className="d-flex gap-3 top-icons">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="text-white">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="text-white">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="https://www.swiggy.com/" target="_blank" rel="noreferrer" className="text-white">
                <i className="fa-solid fa-bag-shopping"></i>
              </a>
              <a href="https://www.zomato.com/" target="_blank" rel="noreferrer" className="text-white">
                <i className="fa-solid fa-utensils"></i>
              </a>
            </div>
            <span><i className="fa-solid fa-phone me-1"></i>+91 9021985582</span>
            <span><i className="fa-solid fa-envelope me-1"></i>anushkasbiryani@gmail.com</span>
          </div>

          <div className="d-flex gap-4 flex-wrap" style={{ fontSize: '14px' }}>
            <span><i className="fa-solid fa-location-dot me-1"></i>Malad West, Mumbai</span>
            <span><i className="fa-solid fa-user me-1"></i>Log In | Sign Up</span>
          </div>

        </div>
      </div>

      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#f5a800' }}>
        <div className="container">

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNav">

            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/">HOME</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/menu">ORDER ONLINE</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/contact">BOOK A TABLE</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/menu">MENU</Link>
              </li>
            </ul>

            <Link className="navbar-brand mx-lg-5 text-center" to="/">
              <img
                src={logo}
                alt="Anushka's Biryani Logo"
                style={{
                  width: '80px',
                  height: '80px',
                  objectFit: 'cover',
                  borderRadius: '50%',
                  border: '3px solid #5a0a0a',
                  backgroundColor: 'white',
                }}
              />
              <div style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 'bold',
                color: '#5a0a0a',
                fontSize: '1.2rem',
                marginTop: '5px',
              }}>
                Anushka's Biryani
              </div>
            </Link>

            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/about">ABOUT US</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/location">LOCATION</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/contact">CONTACT</Link>
              </li>
            </ul>

          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar