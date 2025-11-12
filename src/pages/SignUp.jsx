import React from 'react'
import sideImg from "../assets/Side Image.png"
import { CgGoogle } from 'react-icons/cg'
function SignUp() {
    return (
        <div className='flex m-12 mt-26'>

            <div>
                <img src={sideImg} alt="" />
            </div>
            <div className='flex flex-col justify-center items-center w-full'>
                <div>

                    <h2 className='text-2xl font-bold'>Create Your account</h2>
                    <p>Enter your details</p>
                    <form action="" className='my-10 flex flex-col gap-4'>
                        <input type="text" placeholder='Enter name' className='border-b border-gray-400 outline-none px-3' />
                        <input type="text" placeholder='Enter email ' className='border-b border-gray-400 outline-none px-3' />
                        <input type="password" placeholder='*********' className='border-b border-gray-400 outline-none px-3' />

                        <button className='bg-red-900 p-4 text-white font-bold rounded'>Create Account</button>

                        <div className='flex justify-center items-center border border-gray-400 p-3 rounded gap-3'>
                            <CgGoogle/>
                            Continue With Google
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default SignUp