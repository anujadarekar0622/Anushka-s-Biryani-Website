function Footer() {
  return (
    <footer style={{ backgroundColor: '#1a0000', color: '#f0e0c0' }}>

      <div className="container py-5">
        <div className="row g-4">

          
          <div className="col-12 col-md-4">
            <h4 style={{ fontFamily: 'Georgia, serif', color: '#f5a800', fontStyle: 'italic' }}>
              <i className="fa-solid fa-bowl-rice me-2"></i>
              Anushka's Biryani
            </h4>
            <p style={{ color: '#ccc', fontSize: '0.95rem', marginTop: '12px' }}>
              Serving the most authentic and delicious biryanis in town.
              Made with love, fresh spices, and traditional recipes.
            </p>

            
            <div className="d-flex gap-3 mt-3" style={{ fontSize: '20px' }}>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" style={{ color: '#f5a800' }}>
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" style={{ color: '#f5a800' }}>
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="https://www.swiggy.com/" target="_blank" rel="noreferrer" style={{ color: '#f5a800' }}>
                <i className="fa-solid fa-bag-shopping"></i>
              </a>
              <a href="https://www.zomato.com/" target="_blank" rel="noreferrer" style={{ color: '#f5a800' }}>
                <i className="fa-solid fa-utensils"></i>
              </a>
            </div>
          </div>

        
          <div className="col-6 col-md-2">
            <h6 style={{ color: '#f5a800', fontFamily: 'Georgia, serif', marginBottom: '16px' }}>
              Quick Links
            </h6>
            <ul className="list-unstyled" style={{ fontSize: '0.95rem' }}>
              <li className="mb-2"><a href="/" style={{ color: '#ccc', textDecoration: 'none' }}>Home</a></li>
              <li className="mb-2"><a href="/menu" style={{ color: '#ccc', textDecoration: 'none' }}>Menu</a></li>
              <li className="mb-2"><a href="/about" style={{ color: '#ccc', textDecoration: 'none' }}>About Us</a></li>
              <li className="mb-2"><a href="/gallery" style={{ color: '#ccc', textDecoration: 'none' }}>Gallery</a></li>
              <li className="mb-2"><a href="/contact" style={{ color: '#ccc', textDecoration: 'none' }}>Contact</a></li>
            </ul>
          </div>

      
          <div className="col-6 col-md-3">
            <h6 style={{ color: '#f5a800', fontFamily: 'Georgia, serif', marginBottom: '16px' }}>
              Opening Hours
            </h6>
            <ul className="list-unstyled" style={{ color: '#ccc', fontSize: '0.95rem' }}>
              <li className="mb-2">
                <i className="fa-regular fa-clock me-2" style={{ color: '#f5a800' }}></i>
                Mon – Fri: 11:00 AM – 11:00 PM
              </li>
              <li className="mb-2">
                <i className="fa-regular fa-clock me-2" style={{ color: '#f5a800' }}></i>
                Saturday: 10:00 AM – 11:30 PM
              </li>
              <li className="mb-2">
                <i className="fa-regular fa-clock me-2" style={{ color: '#f5a800' }}></i>
                Sunday: 10:00 AM – 10:00 PM
              </li>
            </ul>
          </div>

     
          <div className="col-12 col-md-3">
            <h6 style={{ color: '#f5a800', fontFamily: 'Georgia, serif', marginBottom: '16px' }}>
              Contact Us
            </h6>
            <ul className="list-unstyled" style={{ color: '#ccc', fontSize: '0.95rem' }}>
              <li className="mb-2">
                <i className="fa-solid fa-location-dot me-2" style={{ color: '#f5a800' }}></i>
                Malad West, Mumbai, Maharashtra
              </li>
              <li className="mb-2">
                <i className="fa-solid fa-phone me-2" style={{ color: '#f5a800' }}></i>
                +91 9021985582
              </li>
              <li className="mb-2">
                <i className="fa-solid fa-envelope me-2" style={{ color: '#f5a800' }}></i>
                anushkasbiryani@gmail.com
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div style={{
        borderTop: '1px solid #3a0000',
        backgroundColor: '#0f0000',
        padding: '16px 0',
        textAlign: 'center',
        color: '#aaa',
        fontSize: '0.85rem',
      }}>
        © {new Date().getFullYear()} Anushka's Biryani. All rights reserved. Made with
        <i className="fa-solid fa-heart mx-1" style={{ color: '#8b1a1a' }}></i>
        in Mumbai.
      </div>

    </footer>
  )
}

export default Footer