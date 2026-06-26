function Location() {
  return (
    <section style={{ backgroundColor: '#fff8ee', padding: '60px 20px' }}>
      <div className="container">

        <h2
          className="text-center mb-2"
          style={{ fontFamily: 'Georgia, serif', color: '#8b1a1a', fontStyle: 'italic', fontSize: '2.2rem' }}
        >
          Find Us
        </h2>

        <p className="text-center mb-5" style={{ color: '#666' }}>
          Come visit us — we're easy to find in Malad West!
        </p>

        <div className="row g-4 align-items-start">

          <div className="col-12 col-md-4">

            <div className="p-4 rounded mb-3" style={{ backgroundColor: '#f5a800' }}>
              <h5 style={{ color: '#5a0a0a', fontFamily: 'Georgia, serif' }}>
                <i className="fa-solid fa-location-dot me-2"></i>Address
              </h5>
              <p style={{ color: '#5a0a0a', marginBottom: 0 }}>
                Shop No. 5, Biryani Lane,<br />
                Malad West, Mumbai,<br />
                Maharashtra - 400064
              </p>
            </div>

            <div className="p-4 rounded mb-3" style={{ backgroundColor: '#f5a800' }}>
              <h5 style={{ color: '#5a0a0a', fontFamily: 'Georgia, serif' }}>
                <i className="fa-regular fa-clock me-2"></i>Opening Hours
              </h5>
              <p style={{ color: '#5a0a0a', marginBottom: 0 }}>
                Mon – Fri: 11:00 AM – 11:00 PM<br />
                Saturday: 10:00 AM – 11:30 PM<br />
                Sunday: 10:00 AM – 10:00 PM
              </p>
            </div>

            <div className="p-4 rounded" style={{ backgroundColor: '#f5a800' }}>
              <h5 style={{ color: '#5a0a0a', fontFamily: 'Georgia, serif' }}>
                <i className="fa-solid fa-phone me-2"></i>Call Us
              </h5>
              <p style={{ color: '#5a0a0a', marginBottom: 0 }}>+91 9021985582</p>
            </div>

          </div>

          <div className="col-12 col-md-8">
            <div style={{ borderRadius: '14px', overflow: 'hidden', border: '3px solid #f5a800' }}>
              <iframe
                title="Anushka's Biryani Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.4!2d72.8397!3d19.1875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDExJzE1LjAiTiA3MsKwNTAnMjIuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Location