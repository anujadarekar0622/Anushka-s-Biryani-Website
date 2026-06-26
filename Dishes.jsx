import hyderabadi from '../assets/img/hyderabadi.jpg'
import mughlai from '../assets/img/mughlai.jpg'
import lucknowi from '../assets/img/lucknowi.jpg'
import dum from '../assets/img/dum.jpg'
import grilled from '../assets/img/aa.jpg'
import prawn from '../assets/img/prawn.jpg'

const dishes = [
  { id: 1, name: 'Hyderabadi Biryani', img: hyderabadi },
  { id: 2, name: 'Mughlai Biryani', img: mughlai },
  { id: 3, name: 'Lucknowi Biryani', img: lucknowi },
  { id: 4, name: 'Dum Biryani', img: dum },
  { id: 5, name: 'Grilled Chicken Biryani', img: grilled },
  { id: 6, name: 'Prawn Biryani', img: prawn },
]

function Dishes() {
  return (
    <section style={{ backgroundColor: '#fff', padding: '60px 20px' }}>

      <h2
        className="text-center mb-5"
        style={{
          fontFamily: 'Georgia, serif',
          color: '#8b1a1a',
          fontStyle: 'italic',
          fontSize: '2.5rem',
        }}
      >
        We Serve
      </h2>

      <div className="container">
        <div className="row g-4 justify-content-center">
          {dishes.map((dish) => (
            <div className="col-12 col-sm-6 col-lg-4" key={dish.id}>
              <div className="text-center">
                <img
                  src={dish.img}
                  alt={dish.name}
                  style={{
                    width: '100%',
                    height: '260px',
                    objectFit: 'cover',
                    borderRadius: '12px',
                  }}
                />
                <p
                  className="mt-3"
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: '1.1rem',
                    color: '#333',
                  }}
                >
                  {dish.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default Dishes