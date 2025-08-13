import React from 'react'
import Button from './Buttons'

function Next() {
  return (
    <div className='w-full px-26 pt-25 pb-30 bg-[#eff2f1]'>
        <div className='main flex gap-10 '>
        <div className='tex w-[28vw]'>
            <h1 className='text-[2.5vw] tracking-tight leading-[5vh] font-semibold text-zinc-700'>Crafted with excellent material.</h1>
            <h2 className='text-zinc-500 pt-7 pb-5 leading-[3.5vh]'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.</h2>
            <Button  style={{background: 'black', color: 'white', }}>Explore</Button>
        </div>
        <div className='group overflow-hidden'>
          <img className='w-[25vw] h-[40vh]  object-cover transform transition-transform duration-500 group-hover:scale-108 group-hover:brightness-90' src="https://themewagon.github.io/furni/images/product-1.png" alt="" />

          <h1 className='text-zinc-800 font-semibold text-center pt-5 group-hover:text-black transition-colors duration-300'>Nordic Chair</h1>
          <h1 className='text-zinc-800 font-bold text-center pt-1 text-lg group-hover:text-black transition-colors duration-300'>$50.00</h1>
        </div>
        <div className='group overflow-hidden'>
          <img className='w-[25vw] h-[40vh] object-cover transform transition-transform duration-500 group-hover:scale-108 group-hover:brightness-90' src="https://themewagon.github.io/furni/images/product-2.png" alt="" />
          <h1 className='text-zinc-800 font-semibold text-center pt-5  group-hover:text-black transition-colors duration-300'>Kruzo Aero Chair</h1>
          <h1 className='text-zinc-800 font-bold text-center pt-1 text-lg'>$78.00</h1>
        </div>
        <div className='group overflow-hidden'>
          <img className='w-[25vw] h-[40vh] object-cover transform transition-transform duration-500 group-hover:scale-108 group-hover:brightness-90' src="https://themewagon.github.io/furni/images/product-3.png" alt="" />

          <h1 className='text-zinc-800 font-semibold text-center pt-5  group-hover:text-black transition-colors duration-300'>Ergonomic Chair</h1>
          <h1 className='text-zinc-800 font-bold text-center pt-1 text-lg group-hover:text-black transition-colors duration-300'>$49.00</h1>
        </div>
        </div>
    </div>
  )
}

export default Next