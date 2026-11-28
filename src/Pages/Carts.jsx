import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Carts = () => {
    let [products, setProducts] = useState([])
    let navigate = useNavigate()

    let fetchapi = async () => {
        let apidata = await axios.get(`http://localhost:4000/carts`)
        setProducts(apidata.data)
    }
    useEffect(()=>{
        fetchapi()
    },[])

    let handleDelete = async (id) => {
      let bool = window.confirm('Do you want to remove this Product')
      if (bool) {
        await axios.delete(`http://localhost:4000/carts/${id}`)
        toast.info('Product is removed from Cart')
        navigate('/usersportal/products')
      }else{
        toast.warn('Product is not removed from Cart')
      }
    }

  return (
    <>
      <div className="carts">
        <div className="container">
            {products.map((elem)=>{
                let { id, title, category, image, price, rating } = elem
                // console.log(id)
                let total = 0
                for (let product in products){
                    console.log(product["price"]); // undefined
                    let {price} = product

                    /// ********** DOUBT ? here we are iterating in an aaray and array containing objects and then i want to access the property of object so why i am unable to access that property. **********

                    // total += price
                }
                return(
                    <div className="card" key={id}>
                        <div className="category">{category}</div>
                        <img src={image} alt="" />
                        <div className="title">{title}</div>
                        <div className="box">
                            <div className="rating">
                                <div className="rate">{rating.rate}</div>
                                <div className="count">{rating.count}</div>
                            </div>
                            <div className="price">₹{Math.floor(price * 92.65)}.00/-</div>
                        </div>
                        <div className="btn">
                            <button onClick={()=>handleDelete(id)}>
                                Delete
                            </button>
                        </div>
                        <div className="total">{total}</div>
                    </div>
                )
            })}
        </div>
      </div>
    </>
  )
}

export default Carts

// Create route for that in userportal and when user add it to cart then then navigate the user to this page and here display the items which is in cart and calculate the total price and perform delete from cart operation.
