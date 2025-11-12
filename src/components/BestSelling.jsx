import React from 'react'
import { products } from './FlashSale'
import { FaPlus } from 'react-icons/fa'
function BestSelling() {
    return (
        <div className='mx-20 mt-20 flex flex-col gap-5'>
            <div>
                <p className='border-l-8 border-red-500 px-2'>This Month</p>
                <div>
                    <h3 className='text-2xl font-bold'>Beast Selling</h3>
                </div>
            </div>
            <div className='flex  overflow-hidden overflow-x-scroll gap-5 '>
                {
                    products.map(product => <div key={product.id}>
                        <div >
                            <img src={product.img} alt="" className='h-[200px] min-w-[200px]' />
                            <p>{product.title}</p>
                            <p>₹ {product.price} </p>
                            <div className='p-2 bg-yellow-200 flex gap-2 items-center justify-center'><FaPlus /> Add to cart</div>
                        </div>
                    </div>)
                }
            </div>
        </div>
    )
}

export default BestSelling