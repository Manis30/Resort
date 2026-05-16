import { FaWifi } from "react-icons/fa";
import { LuCircleParking } from "react-icons/lu";
import { FiCoffee } from "react-icons/fi";
import { FaWater } from "react-icons/fa";
import { IoFitnessOutline } from "react-icons/io5";
import { IoIosFitness } from "react-icons/io";
import { IoCarSportOutline } from "react-icons/io5";

export default function Amenities(){
    return(
        <section id='amenities' className="bg-[#121416] px-[20px] sm:px-[40px] md:px-[60px] lg:px-[100px] py-[20px] sm:py-[30px] md:py-[40px] lg:py-[60px]  text-[#ffffff] ">
           <div className="flex justify-center">
                <div className="text-center mb-[50px]">
                    <h1 className="text-[35px] font-medium ">Amenities</h1>
                    <p className="font-extralight">Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                </div>
            </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[25px]">
                        <div className="text-center cursor-pointer border border-[#222427] rounded-md bg-[#222427] p-[30px] hover:border-[#b89359] transition-all duration-300 hover:-translate-y-3 ">
                          <div className="flex justify-center text-[35px] text-[#b89359] my-[20px]"><FaWater/></div>
                            <h1 className="text-[25px] font-medium my-[10px]">Swimming Pool</h1>
                            <p className="text-[#b5b5b5] text-[15px] font-extralight">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                        </div>
                         <div className="text-center cursor-pointer border border-[#222427] rounded-md bg-[#222427] p-[30px] hover:border-[#b89359] transition-all duration-300 hover:-translate-y-3 ">
                          <div className="flex justify-center text-[35px] text-[#b89359] my-[20px]"><IoFitnessOutline/></div>
                            <h1 className="text-[25px] font-medium my-[10px]">Spa & Wellness</h1>
                            <p className="text-[#b5b5b5] text-[15px] font-extralight">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                        </div>
                         <div className="text-center cursor-pointer border border-[#222427] rounded-md bg-[#222427] p-[30px] hover:border-[#b89359] transition-all duration-300 hover:-translate-y-3 ">
                          <div className="flex justify-center text-[35px] text-[#b89359] my-[20px]"><FiCoffee/></div>
                            <h1 className="text-[25px] font-medium my-[10px]">Restaurant & Bar</h1>
                            <p className="text-[#b5b5b5] text-[15px] font-extralight">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                        </div>
                         <div className="text-center cursor-pointer border border-[#222427] rounded-md bg-[#222427] p-[30px] hover:border-[#b89359] transition-all duration-300 hover:-translate-y-3 ">
                          <div className="flex justify-center text-[35px] text-[#b89359] my-[20px]"><IoIosFitness/></div>
                            <h1 className="text-[25px] font-medium my-[10px]">Fitness Center</h1>
                            <p className="text-[#b5b5b5] text-[15px] font-extralight">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                        </div>
                         <div className="text-center cursor-pointer border border-[#222427] rounded-md bg-[#222427] p-[30px] hover:border-[#b89359] transition-all duration-300 hover:-translate-y-3 ">
                          <div className="flex justify-center text-[35px] text-[#b89359] my-[20px]"><FaWifi/></div>
                            <h1 className="text-[25px] font-medium my-[10px]">Free Wi-Fi</h1>
                            <p className="text-[#b5b5b5] text-[15px] font-extralight">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.</p>
                        </div>
                         <div className="text-center cursor-pointer border border-[#222427] rounded-md bg-[#222427] p-[30px] hover:border-[#b89359] transition-all duration-300 hover:-translate-y-3 ">
                          <div className="flex justify-center text-[35px] text-[#b89359] my-[20px]"><IoCarSportOutline/></div>
                            <h1 className="text-[25px] font-medium my-[10px]">Free Parking</h1>
                            <p className="text-[#b5b5b5] text-[15px] font-extralight">Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                        </div>
                </div>
        </section>
    );
}