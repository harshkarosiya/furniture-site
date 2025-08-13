import React from 'react'
import Button from './Buttons'

function Landing() {
  return (
    <div className='w-full  bg-[#3b5d50] pl-[7vw] pt-[4vw] '>
        <div className='main-div flex justify-between '>
            <div className='tex-div w-[32vw]   pt-[4vw]'>
             <h1 className='text-white tracking-tight leading-[4.5vw] text-[4vw] font-bold'>Modern Interior Design Studio</h1>
             <h2 className='text-zinc-400 pt-8 font-semibold leading-[3.5vh]'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.</h2>
             <div className='flex mt-6 bg-[] gap-2'>
             <Button  style={{background: '#d0ab1a',color: 'black'}}>Shop Now</Button>
             
             <div className='group border-2 border-[#c1aeae] px-8 relative  py-3  rounded-full  font-semibold overflow-hidden inline-block'> 
               <span className="absolute left-0 bottom-0 w-full h-full bg-[#c1aeae] translate-y-full transition-transform duration-300 group-hover:translate-y-0"></span>

             <span className="relative z-10 text-[#c1aeae] transition-colors duration-300 font-semibold group-hover:text-black">
             Explore
              </span>
             </div>
             </div>
            </div>
            <div className='relative '>
                <div className='absolute top-[2vw] right-0 bg-bg-cover overflow-hidden '>
                   <img src="https://themewagon.github.io/furni/images/dots-light.svg" alt="" />
                   
                </div>
                
               <div className='relative pr-[5vw]'><img className='w-[50vw] h-[72vh]  ' src="https://themewagon.github.io/furni/images/couch.png" alt="" /></div>
            </div>
        </div>
    
    </div>
  )
}

export default Landing