function WhyChooseUs() {
  return (
    <section className="py-5" style={{ backgroundColor: '#eeb01e' }}>
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: '#5a0a0a', fontFamily: 'Georgia, serif' }}>
            Why Choose Anushka's Biryani?
          </h2>
          <p style={{ color: '#555', fontSize: '1rem' }}>
            Authentic taste, premium ingredients, and unforgettable flavors.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-12 col-sm-6 col-md-3">
            <div className="card h-100 text-center shadow border-0">
              <div className="card-body py-4">
                <i className="fa-solid fa-fire fa-2x mb-3" style={{ color: '#8b1a1a' }}></i>
                <h5 style={{ color: '#5a0a0a', fontFamily: 'Georgia, serif' }}>Authentic Taste</h5>
                <p style={{ fontSize: '0.9rem' }}>Traditional recipes crafted with rich spices and love.</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-3">
            <div className="card h-100 text-center shadow border-0">
              <div className="card-body py-4">
                <i className="fa-solid fa-seedling fa-2x mb-3" style={{ color: '#8b1a1a' }}></i>
                <h5 style={{ color: '#5a0a0a', fontFamily: 'Georgia, serif' }}>Fresh Ingredients</h5>
                <p style={{ fontSize: '0.9rem' }}>Quality meat, fresh rice, and aromatic spices every day.</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-3">
            <div className="card h-100 text-center shadow border-0">
              <div className="card-body py-4">
                <i className="fa-solid fa-truck-fast fa-2x mb-3" style={{ color: '#8b1a1a' }}></i>
                <h5 style={{ color: '#5a0a0a', fontFamily: 'Georgia, serif' }}>Fast Delivery</h5>
                <p style={{ fontSize: '0.9rem' }}>Hot biryani delivered quickly to your doorstep.</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-3">
            <div className="card h-100 text-center shadow border-0">
              <div className="card-body py-4">
                <i className="fa-solid fa-star fa-2x mb-3" style={{ color: '#8b1a1a' }}></i>
                <h5 style={{ color: '#5a0a0a', fontFamily: 'Georgia, serif' }}>Top Rated</h5>
                <p style={{ fontSize: '0.9rem' }}>Thousands of happy customers love our biryanis.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs