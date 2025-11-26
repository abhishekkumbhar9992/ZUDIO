
import img1 from '../images/banner/b1.jpg';
import img2 from '../images/banner/b2.jpg';
import img3 from '../images/banner/b3.jpg';
import img4 from '../images/banner/b4.jpg';
import img5 from '../images/Product/Mens/P1.png';
import img6 from '../images/Product/Mens/P2.png';
import img7 from '../images/Product/Mens/P3.png';
import img8 from '../images/Product/Mens/P4.png';
import img9 from '../images/Product/Womens/PW1.png';
import img10 from '../images/Product/Womens/PW10.png';
import img11 from '../images/Product/Womens/PW8.png';
import img12 from '../images/Product/Womens/PW3.png';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import StarIcon from '@mui/icons-material/Star';
import '../Style/Home.css';

function Home({ cart, addToCart }) {

  const mensProducts = [
    { id: 1, img: img5, name: 'AXXITUDE HOT Selling Stylish T-shirt for Men Polyester', price: 399, rating: 4.5 },
    { id: 2, img: img6, name: 'DICE PRINT  STYLISH T-SHIRT FOE MEN', price: 499, rating: 3.5 },
    { id: 3, img: img7, name: 'SLOGAN PRINT SWEATSHIRT T-SHIRT FOE MEN', price: 299, rating: 3 },
    { id: 4, img: img8, name: 'VISCOSE BLEND KNIT T-SHIRT FOE MEN', price: 399, rating:4.5 },
  ];

  const womensProducts = [
    { id: 5, img: img9, name: 'PRINTED SATIN MINI DRESS FOR WOMENS', price: 799, rating: 2.5},
    { id: 6, img: img10, name: 'RIBBED MIDI DRESS FOR WOMENS', price: 699, rating: 3},
    { id: 7, img: img11, name: 'RHINESTONE HALTER DRESS FOR WOMENS', price: 399, rating: 4 },
    { id: 8, img: img12,name: 'SHORT SLEEVE POLO COLLAR DRESS ', price: 699, rating: 3 },
  ];

  return (
    <div>
      <div className="banner-container">
        <div className="banner">
          <div className="banner-item">
            <img src={img1} alt="Banner 1" />
          </div>
          <div className="banner-item">
            <img src={img2} alt="Banner 2" />
          </div>
          <div className="banner-item">
            <img src={img3} alt="Banner 3" />
          </div>
          <div className="banner-item">
            <img src={img4} alt="Banner 4" />
          </div>
        </div>
      </div>


      <div className='Product-container'>
        <h1>Men's <span>Wear</span></h1>
        <div className='Product'>
          {mensProducts.map(product => (
            <div key={product.id} className='Product-item'>
              <img src={product.img} alt={product.name} />
              <p>{product.name}</p>
              <div>
                {[...Array(Math.floor(product.rating))].map((_, i) => <StarIcon key={i}  className='star'/>)}
                {product.rating % 1 !== 0 && <StarHalfIcon className='star'/>}  
              </div>
              <h3> ₹ {product.price}</h3>
              {cart.find(item => product.id === item.id) === undefined ?
                <button className='AddToCartButton' onClick={() => addToCart(product)}>Add To Cart</button>
                : <button className='RemoveFromCartButton' >Added to the Cart</button>}
            </div>
          ))}
        </div>

        <h1>Women's <span>Wear</span></h1>
        <div className='Product'>
          {womensProducts.map(product => (
            <div key={product.id} className='Product-item'>
              <img src={product.img} alt={product.name} />
              <p>{product.name}</p>
              <div>
                {[...Array(Math.floor(product.rating))].map((_, i) => <StarIcon key={i} className='star' />)}
                {product.rating % 1 !== 0 && <StarHalfIcon className='star' />}
              </div>
              <h3> ₹ {product.price}</h3>
              {cart.find(item => product.id === item.id) === undefined ?
                <button className='AddToCartButton' onClick={() => addToCart(product)}>Add To Cart</button>
                : <button className='RemoveFromCartButton' >Added to the Cart</button>}            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
