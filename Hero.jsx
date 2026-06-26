import { Link } from 'react-router-dom'
import biryaniImg from '../assets/img/Biryani.jpg'

function Hero() {
  return (
    <div
      className="d-flex align-items-center"
      style={{
        backgroundColor: '#f5a800',
        minHeight: '85vh',
        padding: '40px 60px',
      }}
    >
      <div className="col-md-6">
        <h1
          style={{
            fontFamily: 'Georgia, serif',
            fontWeight: 'bold',
            fontSize: '2.8rem',
            color: '#2c0a0a',
            lineHeight: '1.3',
          }}
        >
          We Serve You the Most <br /> Authentic Biryani in Town!
        </h1>

        <div className="d-flex gap-3 mt-4 flex-wrap">
          <Link
            to="/menu"
            className="btn px-4 py-2 fw-bold"
            style={{ backgroundColor: '#8b1a1a', color: 'white', borderRadius: '25px' }}
          >
            Menu
          </Link>
          <button
            className="btn px-4 py-2 fw-bold"
            style={{ backgroundColor: '#5a0a0a', color: 'white', borderRadius: '25px' }}
          >
            Order online
          </button>
          <button
            className="btn px-4 py-2 fw-bold"
            style={{ backgroundColor: '#5a0a0a', color: 'white', borderRadius: '25px' }}
          >
            Book a table
          </button>
        </div>
      </div>

      <div className="col-md-6 text-center">
        <img
          src={biryaniImg}
          alt="Biryani"
          style={{ width: '100%', maxWidth: '550px', objectFit: 'contain' }}
        />
      </div>
    </div>
  )
}

export default Hero