import { useState } from 'react'

function Contactus() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit() {
    if (name && phone && email && message) {
      console.log({ name, phone, email, message })
      setSubmitted(true)
    } else {
      alert('Please fill all fields!')
    }
  }

  function resetForm() {
    setName('')
    setPhone('')
    setEmail('')
    setMessage('')
    setSubmitted(false)
  }

  return (
    <section style={{ backgroundColor: '#fff8ee', padding: '60px 20px' }}>
      <div className="container" style={{ maxWidth: '650px' }}>

        <h2
          className="text-center mb-2"
          style={{ fontFamily: 'Georgia, serif', color: '#8b1a1a', fontStyle: 'italic', fontSize: '2.2rem' }}
        >
          Contact Us
        </h2>

        <p className="text-center mb-4" style={{ color: '#666' }}>
          We'd love to hear from you! Fill in the form and we'll get back to you.
        </p>

        {submitted ? (
          <div className="text-center p-4 rounded" style={{ backgroundColor: '#f5a800' }}>
            <i className="fa-solid fa-circle-check fa-3x mb-3" style={{ color: '#5a0a0a' }}></i>
            <h4 style={{ color: '#5a0a0a', fontFamily: 'Georgia, serif' }}>Message Sent!</h4>
            <p style={{ color: '#5a0a0a' }}>Thank you {name}, we will get back to you soon.</p>
            <button
              className="btn fw-bold mt-2"
              style={{ backgroundColor: '#8b1a1a', color: 'white', borderRadius: '25px' }}
              onClick={resetForm}
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <>
            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: '#5a0a0a' }}>Your Name</label>
              <input type="text" className="form-control" placeholder="Enter your name"
                style={{ borderColor: '#f5a800' }} value={name} onChange={e => setName(e.target.value)} />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: '#5a0a0a' }}>Phone Number</label>
              <input type="tel" className="form-control" placeholder="+91 XXXXXXXXXX"
                style={{ borderColor: '#f5a800' }} value={phone} onChange={e => setPhone(e.target.value)} />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold" style={{ color: '#5a0a0a' }}>Email</label>
              <input type="email" className="form-control" placeholder="youremail@example.com"
                style={{ borderColor: '#f5a800' }} value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold" style={{ color: '#5a0a0a' }}>Message</label>
              <textarea className="form-control" rows="4" placeholder="Write your message..."
                style={{ borderColor: '#f5a800' }} value={message} onChange={e => setMessage(e.target.value)} />
            </div>

            <button
              className="btn w-100 fw-bold py-2"
              style={{ backgroundColor: '#8b1a1a', color: 'white', borderRadius: '25px', fontSize: '1rem' }}
              onClick={handleSubmit}
            >
              Send Message
            </button>
          </>
        )}

      </div>
    </section>
  )
}

export default Contactus