
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Products = () => {
    const location = useLocation()
    let path = location.pathname
    let bool = path.startsWith('/adminportal')

    let [products, setProducts] = useState([])
    let [selectedCategory, setSelectedCategory] = useState('all')

    let fetchapi = async () => {
        let apidata = await axios.get('http://localhost:4000/products')
        setProducts(apidata.data)
    }

    useEffect(() => {
        fetchapi()
    }, [])

    const navigate = useNavigate()

    let handleViewMoreBtn = (id) => {
        if (bool){
            navigate(`/adminportal/viewmore/${id}`)
        }else{
            navigate(`/usersportal/viewmore/${id}`)
        }
        
    }

    // Category links
    let categories = [
        { name: 'All Products', value: 'all' },
        { name: "Men's Clothing", value: "men's clothing" },
        { name: 'Jewelery', value: 'jewelery' },
        { name: 'Electronics', value: 'electronics' },
        { name: "Women's Clothing", value: "women's clothing" }
    ]

    // Filter products based on selected category
    let filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter((elem) => elem.category.toLowerCase() === selectedCategory)

    return (
        <>
            <div className="products">

                <div className="head">
                    <h1>All Products</h1>

                    {bool && 
                    <button onClick={() => navigate('/adminportal/addproducts')}>
                        Add Product
                    </button>}
                    
                </div>

                {/* Category Links */}
                <div className="category-links">
                    {categories.map((elem) => {
                        return (
                            <button
                                key={elem.value}
                                className={selectedCategory === elem.value ? 'active' : ''}
                                onClick={() => setSelectedCategory(elem.value)}
                            >
                                {elem.name}
                            </button>
                        )
                    })}
                </div>

                <div className="container">
                    {filteredProducts.map((elem) => {
                        let { id, title, category, image, price, rating } = elem

                        return (
                            <div className="card" key={id}>
                                <div className="category">{category}</div>

                                <img src={image} alt="" />

                                <div className="title">{title}</div>

                                <div className="box">
                                    <div className="rating">
                                        <div className="rate">{rating.rate}</div>
                                        <div className="count">{rating.count}</div>
                                    </div>

                                    <div className="price">
                                        ₹{Math.floor(price * 92.65)}.00/-
                                    </div>
                                </div>

                                {/* Add to Cart Button */}

                                {bool?<></>:<div className="btn">
                                    <button onClick={() => handleViewMoreBtn(id)}>
                                        View More
                                    </button>
                                </div>}
                            </div>
                        )
                    })}
                </div>

            </div>
        </>
    )
}

export default Products


// Command for activating JSON Server: npx json-server --watch src/jsondata/appdata.json --port 4000