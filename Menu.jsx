import { Link } from 'react-router-dom'

const menuItems = [
  {
    id: 1,
    title: 'Chicken Dum Biryani',
    type: 'Non-Veg',
    price: 199,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a',
    description: 'Slow-cooked chicken with aromatic basmati rice and rich spices.',
  },
  {
    id: 2,
    title: 'Mutton Biryani',
    type: 'Non-Veg',
    price: 299,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd',
    description: 'Tender mutton pieces layered with saffron-infused basmati rice.',
  },
  {
    id: 3,
    title: 'Egg Biryani',
    type: 'Non-Veg',
    price: 149,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93',
    description: 'Boiled eggs cooked in spicy masala with fragrant basmati rice.',
  },
  {
    id: 4,
    title: 'Paneer Biryani',
    type: 'Veg',
    price: 179,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b',
    description: 'Soft paneer cubes cooked with whole spices and basmati rice.',
  },
  {
    id: 5,
    title: 'Veg Biryani',
    type: 'Veg',
    price: 129,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84',
    description: 'Fresh vegetables cooked in traditional biryani style with spices.',
  },
  {
    id: 6,
    title: 'Special Hyderabadi Biryani',
    type: 'Non-Veg',
    price: 249,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0',
    description: 'Our signature Hyderabadi dum biryani with authentic spice blend.',
  },
  {
    id: 7,
    title: 'Prawn Biryani',
    type: 'Non-Veg',
    price: 279,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641',
    description: 'Juicy prawns cooked with coastal spices and long-grain basmati.',
  },
  {
    id: 8,
    title: 'Lucknowi Biryani',
    type: 'Non-Veg',
    price: 229,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0',
    description: 'Delicate Awadhi-style biryani cooked with mild aromatic spices.',
  },
]

function Menu() {
  return (
    <section style={{ backgroundColor: '#fff8ee', minHeight: '100vh', padding: '60px 20px' }}>
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <span
            className="badge px-3 py-2 mb-3"
            style={{ backgroundColor: '#f5a800', color: '#5a0a0a', fontSize: '0.9rem' }}
          >
            Our Menu
          </span>
          <h1
            className="fw-bold"
            style={{ fontFamily: 'Georgia, serif', color: '#2c0a0a' }}
          >
            Anushka's{' '}
            <span style={{ color: '#8b1a1a' }}>Biryani Varieties</span>
          </h1>
          <p style={{ color: '#666', fontSize: '1rem' }}>
            Explore our delicious range of veg and non-veg biryanis.
          </p>
        </div>

        {/* Cards */}
        <div className="row g-4">
          {menuItems.map((item) => (
            <div className="col-12 col-md-6 col-lg-4" key={item.id}>
              <div
                className="card h-100 border-0 shadow"
                style={{ borderRadius: '14px', overflow: 'hidden' }}
              >
                {/* Image — clicking goes to detail page like mam's code */}
                <Link to={`/menu/${item.id}`}>
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.title}
                    style={{ height: '220px', objectFit: 'cover' }}
                  />
                </Link>

                <div className="card-body" style={{ backgroundColor: '#fff' }}>

                  {/* Veg / Non-Veg badge + Rating */}
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span
                      className="badge"
                      style={{
                        backgroundColor: item.type === 'Veg' ? '#198754' : '#8b1a1a',
                        color: 'white',
                        fontSize: '0.8rem',
                      }}
                    >
                      {item.type === 'Veg' ? 'Veg' : 'Non-Veg'}
                    </span>
                    <span style={{ color: '#f5a800', fontWeight: 'bold' }}>
                      <i className="fa-solid fa-star me-1"></i>
                      {item.rating}
                    </span>
                  </div>

                  {/* Title */}
                  <h5
                    className="fw-bold"
                    style={{ fontFamily: 'Georgia, serif', color: '#2c0a0a' }}
                  >
                    {item.title}
                  </h5>

                  {/* Description */}
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>
                    {item.description}
                  </p>

                  {/* Price + Button */}
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <h5 style={{ color: '#8b1a1a', fontWeight: 'bold', marginBottom: 0 }}>
                      &#8377; {item.price}
                    </h5>
                    <button
                      className="btn btn-sm fw-bold"
                      style={{
                        backgroundColor: '#8b1a1a',
                        color: 'white',
                        borderRadius: '20px',
                        padding: '6px 18px',
                      }}
                    >
                      Order Now
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div
          className="mt-5 p-4 rounded-4 text-center"
          style={{ backgroundColor: '#f5a800' }}
        >
          <h3
            className="fw-bold"
            style={{ fontFamily: 'Georgia, serif', color: '#5a0a0a' }}
          >
            <i className="fa-solid fa-bowl-rice me-2"></i>
            Taste the Royal Flavor
          </h3>
          <p style={{ color: '#5a0a0a', marginBottom: 0 }}>
            From spicy chicken biryani to rich veg biryani, every plate is made
            with love at Anushka's Biryani.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Menu