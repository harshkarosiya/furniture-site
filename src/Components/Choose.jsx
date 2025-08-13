import React from 'react'
import { FiTruck } from "react-icons/fi";
import { LuShoppingBag } from "react-icons/lu";
import { TbSteeringWheelFilled } from "react-icons/tb";
import { GiCardExchange } from "react-icons/gi";

function Choose() {
  return (
    <div className=' w-full bg-[#eff2f1] p-28'>
        <div className="container flex gap-10">
            <div className='tex  mr-22 w-[48vw] '>
                <div className=''>
                 <h1 className='text-zinc-800 text-4xl font-semibold '>Why Choose Us</h1>
                 <h2 className='text-zinc-700 pt-4 tracking-tight leading-[2vw]'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.</h2>
                </div>

              <div className="icons-div pt-[4vh]">
                <div className="line1 flex gap-5">
                    <div>
                    <div className="icon text-[2vw] mb-[2vh]"><FiTruck/></div>
                    <h1 className='font-semibold text-zinc-800 mb-[0.6vh]'> Fast & Free Shipping</h1>
                    <h2 className='text-zinc-500 tracking-tight'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.</h2>
                    </div>


                    <div>
                    <div className="icon text-[2vw] mb-[2vh]"><LuShoppingBag/></div>
                    <h1 className='font-semibold text-zinc-800 mb-[0.6vh]'>Easy to Shop</h1>
                    <h2 className='text-zinc-500 tracking-tight'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.</h2>
                    </div>
                </div>
                <div className="line2 flex gap-5 mt-10">
                <div>
                    <div className="icon text-[2vw] mb-[2vh]"><TbSteeringWheelFilled/></div>
                    <h1 className='font-semibold text-zinc-800 mb-[0.6vh]'> 24/7 Support</h1>
                    <h2 className='text-zinc-500 tracking-tight'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.</h2>
                    </div>


                    <div>
                    <div className="icon text-[2vw] mb-[2vh]"><GiCardExchange/></div>
                    <h1 className='font-semibold text-zinc-800 mb-[0.6vh]'>Hassle Free Returns</h1>
                    <h2 className='text-zinc-500 tracking-tight'>Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.</h2>
                    </div>
                </div>

              </div>
            </div>


            <div className='pic relative'>
                <div className=' absolute bg-cover top-[-6vw] left-[-13.5vw] '>
                <img className='w-[30vw] h-[30vh]' src="https://themewagon.github.io/furni/images/dots-yellow.svg" alt="" />
                </div>
                <div className=' relative group overflow-hidden rounded-3xl w-[39vw] h-[80vh]'>
                    <img className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110' src="https://themewagon.github.io/furni/images/why-choose-us-img.jpg" alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Choose