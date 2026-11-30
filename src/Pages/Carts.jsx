import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import './Carts.css'

const Carts = () => {
    let [products, setProducts] = useState([])
    let navigate = useNavigate()

    let fetchapi = async () => {
        let apidata = await axios.get(`http://localhost:4000/carts`)
        setProducts(apidata.data)
    }

    useEffect(() => {
        fetchapi()
    }, [])

    let handleDelete = async (id) => {
        let bool = window.confirm('Do you want to remove this Product')

        if (bool) {
            await axios.delete(`http://localhost:4000/carts/${id}`)
            toast.info('Product is removed from Cart')
            fetchapi()
        } else {
            toast.warn('Product is not removed from Cart')
        }
    }

    // Calculate total price of all cart products
    let total = products.reduce((acc, curr) => acc + Number(curr.price), 0)

    return (
        <>
            <div className="carts">

                <div className="head">
                    <div>
                        <span>YOUR SHOPPING BAG</span>
                        <h1>My Cart</h1>
                    </div>

                    <button onClick={() => navigate('/usersportal/products')}>
                        Continue Shopping
                    </button>
                </div>

                <div className="cart-content">

                    <div className="container">
                        {products.length > 0 ? (
                            products.map((elem) => {
                                let { id, title, category, image, price, rating } = elem

                                return (
                                    <div className="card" key={id}>

                                        <div className="category">{category}</div>

                                        <div className="image">
                                            <img src={image} alt={title} />
                                        </div>

                                        <div className="details">
                                            <div className="title">{title}</div>

                                            <div className="box">
                                                <div className="rating">
                                                    <div className="rate">{rating?.rate}</div>
                                                    <div className="count">{rating?.count}</div>
                                                </div>

                                                <div className="price">
                                                    ₹{Math.floor(price * 92.65)}.00/-
                                                </div>
                                            </div>

                                            <div className="btn">
                                                <button onClick={() => handleDelete(id)}>
                                                    <i className="fa-solid fa-trash"></i>
                                                    Remove from Cart
                                                </button>
                                            </div>
                                        </div>

                                    </div>
                                )
                            })
                        ) : (
                            <div className="empty-cart">
                                <i className="fa-solid fa-cart-shopping"></i>
                                <h2>Your Cart is Empty!</h2>
                                <p>Looks like you haven't added anything to your cart yet.</p>

                                <button onClick={() => navigate('/usersportal/products')}>
                                    Explore Products
                                </button>
                            </div>
                        )}
                    </div>

                    {products.length > 0 && (
                        <div className="cart-summary">
                            <h2>Order Summary</h2>

                            <div className="summary-row">
                                <span>Total Items</span>
                                <span>{products.length}</span>
                            </div>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{Math.floor(total * 92.65)}.00/-</span>
                            </div>

                            <div className="divider"></div>

                            <div className="summary-total">
                                <span>Total Amount</span>
                                <h2>₹{Math.floor(total * 92.65)}.00/-</h2>
                            </div>

                            <button className="checkout-btn">
                                Proceed to Checkout
                            </button>

                            <p>
                                <i className="fa-solid fa-lock"></i>
                                Your order summary
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </>
    )
}

export default Carts


// Create route for that in userportal and when user add it to cart then then navigate the user to this page and here display the items which is in cart and calculate the total price and perform delete from cart operation.
