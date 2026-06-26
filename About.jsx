function About() {
  return (
    <section style={{ backgroundColor: '#fff8ee', padding: '60px 20px' }}>
      <div className="container">

        <h2
          className="text-center mb-4"
          style={{ fontFamily: 'Georgia, serif', color: '#8b1a1a', fontStyle: 'italic', fontSize: '2.2rem' }}
        >
          About Us
        </h2>

        <div className="row align-items-center g-4">

          <div className="col-12 col-md-6">
            <p style={{ fontSize: '1.05rem', color: '#444', lineHeight: '1.8' }}>
              Welcome to <strong>Anushka's Biryani</strong> — your go-to place for the most
              authentic biryani in Mumbai. Every dish is made with fresh ingredients,
              handpicked spices, and recipes passed down through generations.
            </p>
            <p style={{ fontSize: '1.05rem', color: '#444', lineHeight: '1.8', marginTop: '16px' }}>
              Good food brings people together. Whether dining in, ordering online, or
              celebrating a special occasion — every bite here is unforgettable.
            </p>
          </div>

          <div className="col-12 col-md-6">
            <div className="row g-3 text-center">

              <div className="col-6">
                <div className="p-4 rounded" style={{ backgroundColor: '#f5a800' }}>
                  <i className="fa-solid fa-store fa-2x mb-2" style={{ color: '#5a0a0a' }}></i>
                  <h3 style={{ color: '#5a0a0a', fontWeight: 'bold' }}>5+</h3>
                  <p style={{ color: '#5a0a0a', marginBottom: 0 }}>Years of Experience</p>
                </div>
              </div>

              <div className="col-6">
                <div className="p-4 rounded" style={{ backgroundColor: '#f5a800' }}>
                  <i className="fa-solid fa-users fa-2x mb-2" style={{ color: '#5a0a0a' }}></i>
                  <h3 style={{ color: '#5a0a0a', fontWeight: 'bold' }}>10k+</h3>
                  <p style={{ color: '#5a0a0a', marginBottom: 0 }}>Happy Customers</p>
                </div>
              </div>

              <div className="col-6">
                <div className="p-4 rounded" style={{ backgroundColor: '#f5a800' }}>
                  <i className="fa-solid fa-bowl-rice fa-2x mb-2" style={{ color: '#5a0a0a' }}></i>
                  <h3 style={{ color: '#5a0a0a', fontWeight: 'bold' }}>15+</h3>
                  <p style={{ color: '#5a0a0a', marginBottom: 0 }}>Biryani Varieties</p>
                </div>
              </div>

              <div className="col-6">
                <div className="p-4 rounded" style={{ backgroundColor: '#f5a800' }}>
                  <i className="fa-solid fa-star fa-2x mb-2" style={{ color: '#5a0a0a' }}></i>
                  <h3 style={{ color: '#5a0a0a', fontWeight: 'bold' }}>4.8</h3>
                  <p style={{ color: '#5a0a0a', marginBottom: 0 }}>Customer Rating</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About