
import React from 'react'
import './Hero.css'
import { FaExclamation } from "react-icons/fa6"

import christmasTree from '../assets/tree.png'
import santa from '../assets/sants3.png'
import candy from '../assets/candy.png'

const Hero = () => {
  return (
    <section className="hero-section" id="home">

   
      <div className="snow"></div>


      <img
        src={christmasTree}
        alt="Christmas Tree"
        className="christmas-tree"
      />


      <img
        src={santa}
        alt="Christmas Santa"
        className="santa-right"
      />


      <div className="hero-container">
        <div className="hero-content">

          <p className="season-text">
            ✨ THE MAGIC OF CHRISTMAS ✨
          </p>

        
          <div className="title-container">

            <img
              src={candy}
              alt="Christmas Candy"
              className="christmas-candy"
            />

            <h1>
              Merry <span>Christmas</span>
              <FaExclamation />
            </h1>

          </div>

          <h2 className="welcome-text">
            Welcome to Christmas Wonderland....
          </h2>

          <p className="subtitle">
            Celebrate the season of joy, love and happiness.
            Make beautiful memories with your loved ones.
          </p>

          <a href="#gallery" className="explore-btn">
            Enjoy More 🎄
          </a>

        </div>
      </div>

    </section>
  )
}

export default Hero
