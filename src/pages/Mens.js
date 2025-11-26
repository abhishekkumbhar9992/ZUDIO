import React, { useState } from 'react';

import img1 from '../images/Product/Mens/P1.png';
import img2 from '../images/Product/Mens/P2.png';
import img3 from '../images/Product/Mens/P3.png';
import img4 from '../images/Product/Mens/P4.png';
import img5 from '../images/Product/Mens/PM5.png';
import img6 from '../images/Product/Mens/PM6.png';
import img7 from '../images/Product/Mens/PM7.png';
import img8 from '../images/Product/Mens/PM8.png';
import img9 from '../images/Product/Mens/PM9.png';
import img10 from '../images/Product/Mens/PM10.png';
import img11 from '../images/Product/Mens/PM11.png';
import img12 from '../images/Product/Mens/PM12.png';

import '../Style/Womens.css';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import StarIcon from '@mui/icons-material/Star';

const products = [
  { id: 1, img: img1, name: 'AXXITUDE HOT Selling Stylish T-shirt for Men Polyester', price: 399, rating: 3 },
  { id: 2, img: img2, name: 'DICE PRINT  STYLISH T-SHIRT FOE MEN', price: 499, rating: 3.5 },
  { id: 3, img: img3, name: 'SLOGAN PRINT SWEATSHIRT T-SHIRT FOE MEN', price: 299, rating: 3.5 },
  { id: 4, img: img4, name: 'VISCOSE BLEND KNIT T-SHIRT FOE MEN', price: 399, rating: 3 },
  { id: 5, img: img5, name: 'FADED EMBROIDERED TOP T-SHIRT FOE MEN', price: 599, rating: 4 },
  { id: 6, img: img6, name: 'CONTRAST TEXTURED KNIT  T-SHIRT FOE MEN', price: 299, rating: 3.5 },
  { id: 7, img: img7, name: 'T-SHIRT WITH EMBROIDERED SLOGAN  T-SHIRT FOE MEN', price: 499, rating: 3 },
  { id: 8, img: img8, name: 'T-SHIRT WITH EMBROIDERED SLOGAN  T-SHIRT FOE MEN', price: 399, rating: 3.5 },
  { id: 9, img: img9, name: 'FADED T-SHIRT WITH SLOGAN T-SHIRT FOE MEN', price: 499, rating: 4 },
  { id: 10, img: img10, name: 'CONTRAST PRINTED T-SHIRT FOE MEN', price: 699, rating: 3 },
  { id: 11, img: img11, name: 'T-SHIRT WITH EMBROIDERED SLOGAN T-SHIRT FOE MEN', price: 399, rating: 3.5 },
  { id: 12, img: img12, name: 'SEMI-SHEER RIBBED T-SHIRT T-SHIRT FOE MEN', price: 399, rating: 4 },
];

function Mens({ cart, addToCart }) {

  return (
    <div>
      <div className='Product-container'>
        <h1>Mens <span>Wear</span></h1>

        <div className='Product'>
          {products.map(product => (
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
                : <button className='RemoveFromCartButton' >Added to the Cart</button>
                }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Mens;
