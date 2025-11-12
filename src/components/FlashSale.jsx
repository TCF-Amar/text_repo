import React from 'react'
import { FaPlus } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export const products = [{

    id: 1,
    title: "product 1",
    img: "https://picsum.photos/200",
    price: 100
}, {

    id: 2,
    title: "product 2",
    img: "https://picsum.photos/200",
    price: 100
}, {

    id: 3,
    title: "product 3",
    img: "https://picsum.photos/200",
    price: 100
}, {

    id: 4,
    title: "product 4",
    img: "https://picsum.photos/200",
    price: 100
}, {

    id: 5,
    title: "product 5",
    img: "https://picsum.photos/200",
    price: 100
}, {

    id: 6,
    title: "product 6",
    img: "https://picsum.photos/200",
    price: 100
}, {

    id: 7,
    title: "product 7",
    img: "https://picsum.photos/200",
    price: 100
}, {

    id: 8,
    title: "product 8",
    img: "https://picsum.photos/200",
    price: 100
}, {

    id: 9,
    title: "product 9",
    img: "https://picsum.photos/200",
    price: 100
}


]
function FlashSale() {
   
    return (
        <div className='mx-20 mt-20 flex flex-col gap-5'>
            <div>
                <p className='border-l-8 border-red-500 px-2'>Today</p>
                <div>
                    <h3 className='text-2xl font-bold'>Flash Sale</h3>
                </div>
            </div>

            <div className='flex  overflow-hidden overflow-x-scroll gap-5 '>
                {
                    products.map(product => <div key={product.id}>
                        <Link to={`/product?${product.id}`} >
                            <img src={product.img} alt="" className='h-[200px] min-w-[200px]' />
                            <p>{product.title}</p>
                            <p>₹ {product.price} </p>
                            <div className='p-2 bg-yellow-200 flex gap-2 items-center justify-center'><FaPlus /> Add to cart</div>
                        </Link>
                    </div>)
                }
            </div>
        </div>
    )
}

export default FlashSale