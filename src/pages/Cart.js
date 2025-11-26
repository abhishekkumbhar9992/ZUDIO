import react from 'react';
import { Button } from 'bootstrap';
import { Link } from 'react-router-dom';


// NEW CODE 

import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Cart({ cart, setCart }) {


  const increaseQuantity = (product) => {
    const item = cart.find(item => product.id === item.id);
    if (item !== undefined) {
      item.quantity++;
      const updatedCart = cart.map(prod =>
        prod.id === product.id ? { ...prod, prod: item } : prod
      );
      setCart(updatedCart);
    }
  }

  const decreaseQuantity = (product) => {
    const item = cart.find(item => product.id === item.id);
    if (item !== undefined && item.quantity > 1) {
      item.quantity--;
      const updatedCart = cart.map(prod =>
        prod.id === product.id ? { ...prod, prod: item } : prod
      );
      setCart(updatedCart);
    }
  }

  const deleteProduct = (product) => {
    var filteredCart = cart.filter(x => x.id !== product.id);
    setCart(filteredCart);
  }

  const message = () => {  
    alert("Your Order Successful.")
  }

  return (
    <div className='container mt-5'>
      <h1 className='text-center mb-4'>Your Orders</h1>
      <div className='table-responsive'>
        <table className="table table-striped">
          <thead className='thead-dark'>
            <tr>
              <th scope='col'>Product</th>
              <th scope='col'>Name</th>
              <th scope='col'>Price</th>
              <th scope='col'></th>
              <th scope='col'>Quantity</th>
              {/* <th scope='col'></th>
              <th scope='col'></th> */}
              
            </tr>
          </thead>
          <tbody>
            {cart && cart.map((product, index) => (
              <tr key={index}>
                <td><img src={product.img} alt={product.name} className='img-fluid' style={{ width: '110px' }} /></td>
                <td className='font-weight-bold'>{product.name}</td>
                <td className='font-weight-bold'>₹ {product.price * product.quantity}</td>
                <td>
                  <button type="button" className="btn btn-primary btn-sm mx-1" onClick={() => increaseQuantity(product)}>+</button>
                </td>
                <td className='font-weight-bold' style={{textAlign:'center'}}>{product.quantity}</td>
                <td>
                  <button type="button" className="btn btn-primary btn-sm mx-1" onClick={() => decreaseQuantity(product)}>-</button>
                </td>
                <td>
                  <button type="button" className="btn btn-danger btn-sm mx-1" onClick={() => deleteProduct(product)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      </div>
  );
}

export default Cart;
