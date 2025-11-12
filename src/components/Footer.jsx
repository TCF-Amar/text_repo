import React from 'react'

function Footer() {
  return (
      <div className=' bg-black text-white mt-20 flex justify-around  w-full p-10'>
          
          <div>
              <h1 className='text-2xl'>Exclusive</h1>
              <ul>
                  <li>Home</li>
                  <li>About</li>
                  <li>Contact</li>
              </ul>

          </div>
          <div >
              <h1 className='text-2xl'>Support</h1>
              <ul>
                  <li>Help</li>
                  <li>Support</li>
                  <li>FAQ</li>
              </ul>
          </div>
          <div >
              <h1 className='text-2xl'>Account</h1>
              <ul>
                  <li>Sign in</li>
                  <li>Sign up</li>
                  <li>My account</li>
              </ul>
          </div>
          <div >
              <h1 className='text-2xl'>Quick link</h1>
              <ul>
                  <li>Terms & Conditions</li>
                  <li>Privacy Policy</li>
                  <li>Refund Policy</li>
              </ul>
          </div>
          
    </div>
  )
}

export default Footer