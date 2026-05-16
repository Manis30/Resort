import { FaWifi } from "react-icons/fa";
import { IoDiamondOutline } from "react-icons/io5";
import about from '../assets/about.webp'
import { LuCircleParking } from "react-icons/lu";
import { FiCoffee } from "react-icons/fi";
import { FaWater } from "react-icons/fa";
export default function About(){
    return(
        <section id='about' className="bg-[#121416] px-[20px] sm:px-[40px] md:px-[60px] lg:px-[100px] py-[20px] sm:py-[30px] md:py-[40px] lg:py-[60px] gap-[30px] text-[#ffffff] grid grid-cols-1 lg:grid-cols-2">
            <div className="ps-[20px] pt-[30px] ">
                <div className="flex bg-[#b89359] items-center gap-[5px] w-[190px] py-[10px] px-[15px] rounded-3xl mb-[20px]"><IoDiamondOutline/><h1 className="font-semibold">Luxury Redefined</h1></div>
                <h1 className="text-[45px] leading-[55px] font-medium">Where Timeless Elegance Meets Modern Comfort</h1>
                <p className="text-[#b5b5b5] text-[17px] my-[15px]">Nestled in the heart of the city, our boutique hotel offers an extraordinary blend of contemporary luxury and classical charm. Each moment spent with us is carefully crafted to create lasting memories.</p>
                <div className="flex gap-[20px] border border-l-0 border-r-0 my-[20px] py-[15px] border-[#786d5d]">
                    <div>
                        <h3 className="text-[30px] text-[#b89359] font-bold">25+</h3>
                        <p className="text-[#b5b5b5] font-light">Years of Excellence</p>
                    </div>
                     <div>
                        <h3 className="text-[30px] text-[#b89359] font-bold">150</h3>
                        <p className="text-[#b5b5b5] font-light">Luxury Suites </p>
                    </div>
                    <div>
                        <h3 className="text-[30px] text-[#b89359] font-bold">5★</h3>
                        <p className="text-[#b5b5b5] font-light">Rating</p>
                    </div>
                </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[10px]'>
                        <div className="text-[#b89359] flex items-center gap-[5px] bg-[#4e45383d] border border-[#b89359] rounded-3xl justify-center py-[10px]"><FaWifi/><h1 className=" text-[15px]">Complimentary WiFi</h1></div>
                       <div className="text-[#b89359] flex items-center gap-[5px] bg-[#4e45383d] border border-[#b89359] rounded-3xl justify-center py-[10px]"><LuCircleParking/><h1 className=" text-[15px]">Valet Parking</h1></div>
                        <div className="text-[#b89359] flex items-center gap-[5px] bg-[#4e45383d] border border-[#b89359] rounded-3xl justify-center py-[10px]"><FaWater/><h1 className=" text-[15px]">Infinity Pool</h1></div>
                         <div className="text-[#b89359] flex items-center gap-[5px] bg-[#4e45383d] border border-[#b89359] rounded-3xl justify-center py-[10px]"><FiCoffee/><h1 className=" text-[15px]">24/7 Room Service</h1></div>
                    </div>
                    <div className='flex mt-[20px] gap-[10px]'>
                        <button className='uppercase font-bold cursor-pointer rounded-lg  bg-[#c59d5f] py-[15px] px-[22px] hover:bg-[#b89359] duration-300 transition-all '>Explore Rooms</button>
                        <button className='uppercase font-bold cursor-pointer rounded-lg  border border-1 py-[15px] px-[22px] hover:bg-[#b89359] duration-300 transition-all'>Learn More</button>
                    </div>
            </div>
            <div className="  ">
                <img src={about} className="h-full object-cover rounded-xl"/>
            </div>
        </section>
    );
}