import React from 'react'

const Hero = () => {
  return (
    <main className="hero">

      <div className="hero-content">
        <h1>
          YOUR FEET<br />DESERVE<br />THE BEST
        </h1>

        <p>
          YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
          YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
        </p>

        <div className="hero-buttons">
          <button className="shop-btn">Shop Now</button>
          <button className="category-btn">Category</button>
        </div>

        <div className="shopping">
          <p>Also Available On</p>

          <div className="brand-icons">
            <img src="/images/amazon.JPEG" alt="amazon" />
            <img src="/images/flipkart.JPEG" alt="flipkart" />
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img src="/images/shoe.jpg" alt="shoe" />
      </div>

    </main>
  )
}

export default Hero
