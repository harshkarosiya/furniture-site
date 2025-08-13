import React from 'react'
import { IoPersonSharp } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";

function Navbar() {
  return (
    <div className='w-full px-25 py-5 bg-[#3b5d50] z-[45]   '>
        <div className='flex justify-between items-center '>
            <div className='text-white text-3xl font-semibold cursor-pointer'>Furni.</div>

            <div className='flex gap-[3vw]'>
                {["Home", "Shop", "About us", "Services", "Blog", "Contact us"].map((items, index)=>(
                    <div key={index} className=' group relative text-zinc-400 text-[1vw] font-semibold hover:text-white cursor-pointer'>{items}
                     <span className="absolute left-0 bottom-0 block h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span></div>
                ))}
                
                <div className='flex gap-[2vw] ml-[2vw] items-center cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-zinc-800 p-2 rounded-lg'>
                    <div className='text-white text-2xl'><IoPersonSharp/></div>
                    <div className='text-white text-2xl'><FiShoppingCart/></div>
                </div>
                
            </div>
        </div>

    </div>
  )
}

export default Navbar