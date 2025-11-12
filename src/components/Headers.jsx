import React from 'react'
import { HiHeart, HiShoppingCart } from 'react-icons/hi'
import { Link } from 'react-router-dom'

function Headers() {
    return (
        <header className=' h-[100px] bg-[#dadada] w-full flex flex-col justify-center items-center fixed top-0'>
            <div className='h-[30px] bg-[#000000] w-full  text-[#ffffff] text-sm text-center flex items-center justify-center relative'>
                <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
                <Link>Shop now</Link>
                <div className='absolute right-20'>
                    <select name="lang" id="lang">
                        <option value="eng"  className='bg-black'>English</option>
                        <option value="hin" className='bg-black'>Hindi</option>
                        <option value="ban" className='bg-black'>Bangla</option>
                        <option value="mar" className='bg-black'>Marathi</option>

                    </select>

                </div>
            </div>
            <nav className='flex justify-center items-center h-[70px] w-[80%] gap-5 '>
                <div className='flex justify-between items-center w-full'>
                    <h1>Exclusive</h1>
                    <div className='text-sm font-bold flex gap-5'>
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/contact">Contact</Link>
                        <Link to="/signup">Signup</Link>
                    </div>
                </div>
                <div className='flex gap-5 justify-between items-center'>
                    <div>

                    <input type="text" placeholder='What are you looking for?' className='border px-4 w-[300px] rounded' />
                    </div>
                    <HiHeart size={29} />
                    <HiShoppingCart size={29} />
                    
                </div>
            </nav>
        </header>
    )
}

export default Headers