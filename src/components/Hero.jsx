import React from 'react'
import heroImg from "../assets/Frame 560.png"
import { Link } from 'react-router-dom'

function Hero() {

    const tags = [
        {
            title: "Woman’s Fashion",
            path: "/products?q=womans"
        }, {
            title: "Man’s Fashion",
            path: "/products?q=mans"
        }, {
            title: "electronics",
            path: "/products?q=electronics"
        }, {
            title: "Home & lifestyle",
            path: "/products?q=home"
        }, {
            title: "medicine",
            path: "/products?q=medicine"
        }, {
            title: "beauty",
            path: "/products?q=beauty"
        }
        
    ]
  return (
      <section className='flex mt-5 gap-10'>
          <div className='flex-1 flex justify-center items-center border-r-2 border-gray-500'>
              <ul>
                  {
                      tags.map((tag, index) => (
                          <li key={index} className='text-sm mb-3 p-2 bg-gray-200 px-10 underline text-center'>
                              <Link to={tag.path}>{tag.title}</Link> 
                          </li>
                      ))
                  }
              </ul>
          </div>
          <div className='flex-2'>
              <img src={heroImg} alt="" />
          </div>
    </section>
  )
}

export default Hero