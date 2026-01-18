import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='flex justify-between items-center py-6 px-10 bg-blue-900'>
            <Link to='/' className=' text-2xl font-medium'>MediaSearch</Link>
            <div className='flex gap-5  items-center'>
                <Link className='text-base font-medium active:scale-95 bg-white text-black rounded px-4 py-2' to='/collection'>Collection</Link>
                <Link className='text-base font-medium active:scale-95 bg-white text-black rounded px-4 py-2' to='/'>Search</Link>
            </div>
        </div>
  )
}

export default NavBar
