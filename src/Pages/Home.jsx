import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="tagline">WELCOME TO SHOPOSPHERE</span>

          <h1>
            Discover Your
            <span> Perfect Style.</span>
          </h1>

          <p>
            Explore the latest trends, discover amazing products
            and enjoy shopping like never before. Everything you
            love, all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="" className="shop-btn">
              Shop Now <i className="fa-solid fa-arrow-right"></i>
            </Link>

            <Link to="" className="explore-btn">
              Explore Products
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>500+</h3>
              <span>Products</span>
            </div>

            <div>
              <h3>1000+</h3>
              <span>Happy Customers</span>
            </div>

            <div>
              <h3>24/7</h3>
              <span>Support</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="circle"></div>

          <div className="shopping-bag">
            <i className="fa-solid fa-bag-shopping"></i>
          </div>

          <div className="floating-card card-one">
            <i className="fa-solid fa-truck-fast"></i>
            <div>
              <h4>Fast Delivery</h4>
              <span>Right to your doorstep</span>
            </div>
          </div>

          <div className="floating-card card-two">
            <i className="fa-solid fa-tags"></i>
            <div>
              <h4>Best Deals</h4>
              <span>Exciting offers await</span>
            </div>
          </div>

          <div className="discount">
            <h3>NEW</h3>
            <span>COLLECTION</span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="section-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Shop By Category</h2>
          <p>Find everything you need, all under one roof.</p>
        </div>

        <div className="category-container">

          <div className="category-card">
            <div className="category-icon electronics">
              <i className="fa-solid fa-laptop"></i>
            </div>
            <h3>Electronics</h3>
            <p>Explore latest gadgets</p>
            <Link to="">Explore <i className="fa-solid fa-arrow-right"></i></Link>
          </div>

          <div className="category-card">
            <div className="category-icon fashion">
              <i className="fa-solid fa-shirt"></i>
            </div>
            <h3>Fashion</h3>
            <p>Upgrade your wardrobe</p>
            <Link to="">Explore <i className="fa-solid fa-arrow-right"></i></Link>
          </div>

          <div className="category-card">
            <div className="category-icon jewellery">
              <i className="fa-solid fa-gem"></i>
            </div>
            <h3>Jewellery</h3>
            <p>Add a little sparkle</p>
            <Link to="">Explore <i className="fa-solid fa-arrow-right"></i></Link>
          </div>

          <div className="category-card">
            <div className="category-icon accessories">
              <i className="fa-solid fa-bag-shopping"></i>
            </div>
            <h3>Accessories</h3>
            <p>Complete your look</p>
            <Link to="">Explore <i className="fa-solid fa-arrow-right"></i></Link>
          </div>

        </div>
      </section>

      {/* Promotional Section */}
      <section className="offer">
        <div className="offer-content">
          <span>LIMITED TIME OFFER</span>
          <h2>Shopping Made More Exciting!</h2>
          <p>
            Discover amazing products and enjoy great deals
            on your favourite collections.
          </p>
          <Link to="">
            Start Shopping <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>

        <div className="offer-icon">
          <i className="fa-solid fa-gift"></i>
          <div className="offer-circle"></div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features">
        <div className="section-heading">
          <span>THE SHOPOSPHERE ADVANTAGE</span>
          <h2>Why Shop With Us?</h2>
          <p>We make your shopping experience simple and enjoyable.</p>
        </div>

        <div className="feature-container">

          <div className="feature-card">
            <i className="fa-solid fa-truck-fast"></i>
            <h3>Fast Delivery</h3>
            <p>Get your favourite products delivered to your doorstep.</p>
          </div>

          <div className="feature-card">
            <i className="fa-solid fa-shield-halved"></i>
            <h3>Secure Shopping</h3>
            <p>Enjoy a safe and secure shopping experience.</p>
          </div>

          <div className="feature-card">
            <i className="fa-solid fa-tags"></i>
            <h3>Best Prices</h3>
            <p>Discover amazing products at attractive prices.</p>
          </div>

          <div className="feature-card">
            <i className="fa-solid fa-headset"></i>
            <h3>Customer Support</h3>
            <p>We are here to help whenever you need us.</p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Home
