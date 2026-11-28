
import React from 'react'
import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
  return (
    <>
      <div className="about-page">

        {/* Hero Section */}
        <section className="about-hero">
          <div className="hero-content">
            <span className="tagline">WELCOME TO SHOPOSPHERE</span>

            <h1>
              Shopping Made <span>Simple,</span>
              <br />
              Smart & Enjoyable.
            </h1>

            <p>
              Discover a world of amazing products, great choices, and
              effortless shopping. Shoposphere brings everything you need
              together in one convenient place.
            </p>

            <Link to="/usersportal/products" className="shop-btn">
              Explore Products
            </Link>
          </div>

          <div className="hero-visual">
            <div className="circle">
              <div className="shopping-icon">
                <i className="fa-solid fa-bag-shopping"></i>
              </div>
            </div>

            <div className="floating-card card-one">
              <i className="fa-solid fa-tags"></i>
              <span>Great Choices</span>
            </div>

            <div className="floating-card card-two">
              <i className="fa-solid fa-heart"></i>
              <span>Happy Shopping</span>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="about-intro">
          <div className="section-heading">
            <span>WHO WE ARE</span>
            <h2>About Shoposphere</h2>
          </div>

          <div className="intro-content">
            <div className="intro-icon">
              <i className="fa-solid fa-store"></i>
            </div>

            <div className="intro-text">
              <h3>Your Everyday Shopping Destination</h3>

              <p>
                Shoposphere is an ecommerce platform designed to make
                online shopping convenient, accessible, and enjoyable.
                We bring a variety of products together so customers can
                explore different categories and find what they need
                with ease.
              </p>

              <p>
                From browsing products to discovering new favourites,
                our goal is to create a smooth and user-friendly shopping
                experience.
              </p>
            </div>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="mission-vision">
          <div className="section-heading">
            <span>OUR PURPOSE</span>
            <h2>Mission & Vision</h2>
          </div>

          <div className="purpose-container">
            <div className="purpose-card mission">
              <div className="purpose-icon">
                <i className="fa-solid fa-bullseye"></i>
              </div>

              <h3>Our Mission</h3>

              <p>
                To provide a convenient and enjoyable online shopping
                experience through a simple platform, diverse product
                choices, and an easy-to-use interface.
              </p>
            </div>

            <div className="purpose-card vision">
              <div className="purpose-icon">
                <i className="fa-solid fa-eye"></i>
              </div>

              <h3>Our Vision</h3>

              <p>
                To build a trusted shopping destination where customers
                can explore products effortlessly and enjoy a seamless
                digital shopping journey.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-us">
          <div className="section-heading">
            <span>THE SHOPOSPHERE EXPERIENCE</span>
            <h2>Why Choose Us?</h2>
            <p>
              We focus on making every step of your shopping journey
              simple and convenient.
            </p>
          </div>

          <div className="features-container">

            <div className="feature-card">
              <div className="feature-icon orange">
                <i className="fa-solid fa-layer-group"></i>
              </div>
              <h3>Wide Product Choices</h3>
              <p>
                Explore different product categories and discover
                items that match your needs.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon yellow">
                <i className="fa-solid fa-laptop"></i>
              </div>
              <h3>Easy Navigation</h3>
              <p>
                Enjoy a clean and user-friendly interface that makes
                browsing products simple.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon coral">
                <i className="fa-solid fa-bag-shopping"></i>
              </div>
              <h3>Convenient Shopping</h3>
              <p>
                Browse and explore products from the comfort of
                your home.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon charcoal">
                <i className="fa-solid fa-star"></i>
              </div>
              <h3>Customer Focused</h3>
              <p>
                We aim to make the shopping experience smooth,
                accessible, and enjoyable.
              </p>
            </div>

          </div>
        </section>

        {/* Call to Action */}
        <section className="about-cta">
          <div className="cta-content">
            <h2>Ready to Explore Shoposphere?</h2>
            <p>
              Discover products, explore categories, and enjoy
              a convenient shopping experience.
            </p>

            <Link to="/usersportal/products" className="cta-btn">
              Start Shopping
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </section>

      </div>
    </>
  )
}

export default About
