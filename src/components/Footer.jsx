import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom'
import { faArrowRight, faHeart, faPhone, faShoppingCart, faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faInstagram, faInstagramSquare, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faFacebook } from '@fortawesome/free-brands-svg-icons/faFacebook'

function Footer() {
  return (
    <>
      <footer className="bg-orange-500 text-white p-5 bottom-0">
        <div className="grid grid-cols-4">
          <div>
            <Link to="/" className="text-2xl flex items-center gap-2 hover:text-amber-300 transition-colors duration-300">
              <FontAwesomeIcon icon={faTruckFast} />
              <span>Daily Cart</span>
            </Link>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, cumque nisi! Nobis sapiente deleniti consequatur minima hic voluptatum delectus tenetur!</p>
          </div>
          <div>
            <h1 className='text-xl font-bold' >Links</h1>
            <ul>
              <li><Link to={'/'}>Homepage</Link></li>
              <li><Link to={'/wishlist'}>Wishlist</Link></li>
              <li><Link to={'/cart'}>Cart</Link></li>
            </ul>
          </div>
          <div>
            <h1 className='text-xl font-bold' >Guides</h1>
            <ul>
              <li>React</li>
              <li>React Bootstrap</li>
              <li>React Router</li>
            </ul>
          </div>
          <div>
            <h1 className='text-xl font-bold mb-3' >Contact Us</h1>
            <input type="text" placeholder='Enter your mail here' />
            <button><FontAwesomeIcon icon={faArrowRight} /></button>
            <ul className='flex gap-4 mt-3'>
              <li><FontAwesomeIcon icon={faTwitter} /></li>
              <li><FontAwesomeIcon icon={faInstagram} /></li>
              <li><FontAwesomeIcon icon={faFacebook} /></li>
              <li><FontAwesomeIcon icon={faLinkedin} /></li>
              <li><FontAwesomeIcon icon={faGithub} /></li>
              <li><FontAwesomeIcon icon={faPhone} /></li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer