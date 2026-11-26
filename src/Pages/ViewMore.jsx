import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './ViewMore.css'
import { toast } from 'react-toastify'

const ViewMore = () => {
    let params = useParams()
    let productId = params.id
    // console.log(productId)

    const navigate = useNavigate()
    
    let [oneProduct, setOneProduct] = useState({})

    let fetchSingleProduct = async () => {
      let singleData = await axios.get(`http://localhost:4000/products/${productId}`)
      setOneProduct(singleData.data);
    }
    useEffect(()=>{
      fetchSingleProduct()
    },[])

    let {id, title, price, description, category, image, rating} = oneProduct

    let handleDelete = () => {
      let bool = window.confirm('Do you want to Delete this Product')
      if (bool) {
        axios.delete(`http://localhost:4000/products/${productId}`)
        toast.info('Product is Deleted')
        navigate('/adminportal/products')
      }else{
        toast.warn('Product is not Deleted')
      }
    }

  return (
    <>
      <div className="viewmore">
        <div className="card">
          <div className="close">
            <button onClick={()=>navigate('/adminportal/products')}>Close</button>
          </div>
          <div className="left">
            <div className="category">{category}</div>
            <div className="image">
              <img src={image} alt="" />
            </div>
          </div>
          <div className="right">
            <div className="title">{title}</div>
            <div className="description">{description}</div>
            <div className="box">
              <div className="rating">
                <div className="rate">{rating?.rate}</div>
                <div className="count">{rating?.count}</div>
              </div>
              <div className="price">₹{Math.floor(price * 92.65)}.00/-</div>
              <div className="delete">
                <button onClick={handleDelete}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ViewMore
