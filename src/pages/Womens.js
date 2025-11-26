import React, { useState } from 'react';

import img1 from '../images/Product/Womens/PW1.png';
import img2 from '../images/Product/Womens/PW2.png';
import img3 from '../images/Product/Womens/PW3.png';
import img4 from '../images/Product/Womens/PW4.png';
import img5 from '../images/Product/Womens/PW5.png';
import img6 from '../images/Product/Womens/PW6.png';
import img7 from '../images/Product/Womens/PW7.png';
import img8 from '../images/Product/Womens/PW8.png';
import img9 from '../images/Product/Womens/PW9.png';
import img10 from '../images/Product/Womens/PW10.png';
import img11 from '../images/Product/Womens/PW11.png';
import img12 from '../images/Product/Womens/PW12.png';

import '../Style/Womens.css';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import StarIcon from '@mui/icons-material/Star';

const products = [
  { id: 1, img: img1, name: 'PRINTED SATIN MINI DRESS FOR WOMENS', price: 799, rating: 3.5 },
  { id: 2, img: img2, name: 'DRAPED MINI DRESS FOR WOMENS', price: 399, rating: 3 },
  { id: 3, img: img3, name: 'SHORT SLEEVE POLO COLLAR DRESS ', price: 699, rating: 3.5 },
  { id: 4, img: img4, name: 'LACE DENIM DRESS FOR WOMENS', price: 499, rating: 4 },
  { id: 5, img: img5, name: 'PRINTED SATIN JUMPSUIT FOR WOMENS', price: 599, rating: 3 },
  { id: 6, img: img6, name: 'ZW COLLECTION SHORT DRESS FOR WOMENS', price: 299, rating: 3.5 },
  { id: 7, img: img7, name: 'ZW COLLECTION PRINTED SLIP DRESS FOR WOMENS', price: 499, rating: 4 },
  { id: 8, img: img8, name: 'RHINESTONE HALTER DRESS FOR WOMENS', price: 399, rating: 3 },
  { id: 9, img: img9, name: 'MINI DRESS WITH BUTTONS FOR WOMENS', price: 799, rating: 3.5 },
  { id: 10, img: img10, name: 'RIBBED MIDI DRESS FOR WOMENS', price: 699, rating: 4 },
  { id: 11, img: img11, name: 'LONG POLYAMIDE DRESS FOR WOMENS ', price: 399, rating: 3 },
  { id: 12, img: img12, name: 'DRAPED HALTER DRESS FOR WOMENS ', price: 499, rating: 3.5 },
];

function Womens({cart, addToCart}) {
 
  return (
    <div>
      <div className='Product-container'>
        <h1>Women's <span>Wear</span></h1>

        <div className='Product'>
          {products.map(product => (
            <div key={product.id} className='Product-item'>
              <img src={product.img} alt={product.name} />
              <p>{product.name}</p>
              <div>
                {[...Array(Math.floor(product.rating))].map((_, i) => <StarIcon key={i} className='star'/>)}
                {product.rating % 1 !== 0 && <StarHalfIcon className='star' />}
              </div>
              <h3> ₹ {product.price}</h3>
              {cart.find(item => product.id === item.id) === undefined ?
                <button className='AddToCartButton' onClick={() => addToCart(product)}>Add To Cart</button>
                : <button className='RemoveFromCartButton' >Added to the Cart</button>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Womens;
