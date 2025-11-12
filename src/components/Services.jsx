import React from 'react'
import { BiCheck, BiHeadphone } from 'react-icons/bi'
import { FaCar, FaVenus } from 'react-icons/fa'

function Services() {

    const services = [
        {
            icon: <FaCar size={43} />,
            title: "Free and Fast Delivery",
            dec:"Free Delivery on all orders over $100"
        },
        {
            icon: <BiHeadphone size={43} />,
            title: "24/7 Support",
            dec: "Friendly 24/7 customer support"
        },
        {
            icon: <BiCheck size={ 43} />,
            title: "Secure Payment",
            dec: "100% secure payment"
        }
    ]
    return (
        <div className='flex  gap-30 justify-center items-center'>
            {

            services.map((service, index) => <div key={index}>
                <div className='flex flex-col gap-2 items-center'>
                    {service.icon}
                    <h3>{service.title}</h3>
                <p>{service.dec}</p>
                </div>
            </div>)
        }</div>
    )
}

export default Services