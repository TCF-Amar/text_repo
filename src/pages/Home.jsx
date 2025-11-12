import React from 'react'
import Hero from '../components/Hero'
import FlashSale from '../components/FlashSale'
import Category from '../components/Category'
import BestSelling from '../components/BestSelling'
import img from "../assets/Frame 560.png"
import Services from '../components/Services'

function Home() {
    return (
        <div className='flex flex-col '>
            <Hero />
            <FlashSale />
            <Category />
            <BestSelling />
            <div className='flex items-center justify-center my-10'>

                <img src={img} alt="" />
            </div>

            <Services/>
        </div>
    )
}

export default Home