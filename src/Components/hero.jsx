import heroBanner from '../assets/hero.jpg';
import { FaWifi } from "react-icons/fa";
import { LuCircleParking } from "react-icons/lu";
import { FiCoffee } from "react-icons/fi";
import { FaWater } from "react-icons/fa";

export default function Hero(){
    return(
        <main id='home' className='relative h-[650px] text-[#ffffff]' >
            <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage:`URL(${heroBanner})`}}></div>
            <div className='inset-0 absolute bg-black/60'></div>
            <div className='relative z-10 flex items-center justify-center h-full'>
                    <div className='text-center'>
                        <h1 className='text-[35px] md:text-[40px] lg:text-[60px] font-bold pb-[10px]'>Luxury Redefined</h1>
                    <div className='flex justify-center pb-[20px]'>
                        <div className='max-w-[700px]  w-100% '>
                            <p className=' text-[20px]'>Experience unparalleled comfort and elegance in the heart of the city. Where every moment becomes a cherished memory.</p>
                        </div>
                    </div>
                    <div className='flex justify-center gap-[10px]'>
                        <button className='uppercase font-bold cursor-pointer rounded-3xl  bg-[#c59d5f] py-[15px] px-[22px]  hover:bg-[#b89359] duration-300 transition-all '>Book Your Stay</button>
                        <button className='uppercase font-bold cursor-pointer rounded-3xl  border border-1 py-[15px] px-[22px] hover:bg-[#b89359] duration-300 transition-all'>Explore Amenities</button>
                    </div>
                    <div className='flex gap-[40px] justify-center overflow-hidden mt-[30px]'>
                            <div className='flex cursor-pointer hover:-translate-y-1  duration-300 transition-all flex-col gap-[10px] items-center justify-center'>
                                <h1 className='text-[28px] text-[#c59d5f]'><FaWifi/></h1>
                                <h4 className='font-bold capitalize'>Free Wifi</h4>
                            </div>
                              <div className='flex flex-col cursor-pointer hover:-translate-y-1  duration-300 transition-all gap-[10px] items-center justify-center'>
                                <h1 className='text-[28px] text-[#c59d5f]'><LuCircleParking/></h1>
                                <h4 className='font-bold capitalize'>Free Parking</h4>
                            </div>
                             <div className='flex flex-col cursor-pointer hover:-translate-y-1  duration-300 transition-all gap-[10px] items-center justify-center'>
                                <h1 className='text-[28px] text-[#c59d5f]'><FiCoffee/></h1>
                                <h4 className='font-bold capitalize'>Room Service</h4>
                            </div>
                             <div className='flex flex-col cursor-pointer hover:-translate-y-1  duration-300 transition-all gap-[10px] items-center justify-center'>
                                <h1 className='text-[28px] text-[#c59d5f]'><FaWater/></h1>
                                <h4 className='font-bold capitalize'>Swimming Pool</h4>
                            </div>
                    </div>
                    
                    </div>
                    
            </div>
        </main>
    );
}