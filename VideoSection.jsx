function VideoSection() {
  return (
    <section style={{ backgroundColor: '#fff', padding: '60px 20px' }}>

      <h2
        className="text-center mb-3"
        style={{
          fontFamily: 'Georgia, serif',
          color: '#8b1a1a',
          fontStyle: 'italic',
          fontSize: '2.2rem',
        }}
      >
        Deliciousness Jumping Into The Mouth!
      </h2>

      <p
        className="text-center mb-5 mx-auto"
        style={{ color: '#555', fontSize: '1rem', maxWidth: '800px' }}
      >
        The perfect plate of biryani is bliss, and is complete in itself. It draws
        you in with the scent, and keeps you there as soon as the first mouthful hits your senses.
      </p>

      <div className="container">
        <div className="row g-4 justify-content-center">

          <div className="col-12 col-md-6">
            <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
              <iframe
                width="100%"
                height="300"
                src="https://www.youtube.com/embed/7SJh6vNR7jI?origin=http://localhost:5173"
                title="Varieties of Biryani"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-center mt-2" style={{ fontFamily: 'Georgia, serif', color: '#333' }}>
              Varieties of Biryani
            </p>
          </div>

          <div className="col-12 col-md-6">
            <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
              <iframe
                width="100%"
                height="300"
                src="https://www.youtube.com/embed/lOs8YT6BXTE?origin=http://localhost:5173"
                title="The Story of Biryani"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-center mt-2" style={{ fontFamily: 'Georgia, serif', color: '#333' }}>
              The Story of Biryani
            </p>
          </div>

        </div>
      </div>

    </section>
  )
}

export default VideoSection