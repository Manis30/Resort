import { IoDiamondOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";

export default function Contact(){
    return(
        <section id='contact' className="bg-[#121416] px-[20px] sm:px-[40px] md:px-[60px] lg:px-[100px] py-[20px] sm:py-[30px] md:py-[40px] lg:py-[60px]  text-[#ffffff] ">
            <div className="flex justify-center">
                <div className="text-center mb-[50px]">
                    <h1 className="text-[35px] font-medium ">Contact</h1>
                    <p className="font-extralight">Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-[40px]">
                <div>
                     <div className="flex bg-[#b89359] items-center gap-[5px] w-[150px] py-[10px] px-[15px] rounded-3xl mb-[10px]"><IoDiamondOutline/><h1 className="font-semibold">Get in Touch</h1></div>
                     <h1 className="text-[45px] leading-[55px] font-medium">Plan Your Stay</h1>
                     <p className="text-[#b5b5b5] text-[17px] my-[15px]">Our reservations team is here to craft the perfect itinerary for your visit. Reach out and let us take care of everything.</p>
                     
                      <div className="flex gap-[20px] ps-[10px] my-[10px]">
                        <div className="flex text-[#b89359] text-[20px] font-semibold justify-center items-center">
                            <IoLocationOutline/>
                        </div>
                        <div>
                            <h3 className="text-[#b89359] uppercase text-[15px] font-medium">Location</h3>
                            <p className="text-[#b5b5b5] text-[14px]">NH 48, Aravali Foothills,</p>
                            <p className="text-[#b5b5b5] text-[14px]">Alwar District, Rajasthan 301001</p>
                        </div>
                     </div>
                      <div className="flex gap-[20px] ps-[10px] my-[10px]">
                        <div className="flex text-[#b89359] text-[20px] font-semibold justify-center items-center">
                            <FaPhone/>
                        </div>
                        <div>
                            <h3 className="text-[#b89359] uppercase text-[15px] font-medium">Reservations</h3>
                            <p className="text-[#b5b5b5] text-[14px]">+91 98765 43210,</p>
                            <p className="text-[#b5b5b5] text-[14px]">Mon – Sun, 8 AM – 10 PM IST</p>
                        </div>
                     </div>
                      <div className="flex gap-[20px] ps-[10px] my-[10px]">
                        <div className="flex text-[#b89359] text-[20px] font-semibold justify-center items-center">
                            <HiOutlineMail/>
                        </div>
                        <div>
                            <h3 className="text-[#b89359] uppercase text-[15px] font-medium">Email</h3>
                            <p className="text-[#b5b5b5] text-[14px]">reservations@aravaliresort.com</p>
                        </div>
                     </div>
                </div>
                <div className="border border-[#b89359] bg-[#3b352f] p-[30px] h-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] mb-[20px]">
                        <div className="flex flex-col">
                            <label for='firstname' className="text-[#9d9c9c] uppercase text-[13px] font-extralight mb-[5px]">First Name</label>
                            <input type="text" id='firstname' className="outline-0 focus:border-[#b89359]
    focus:ring-1
    focus:ring-[#b89359]
    transition-all
    duration-300 bg-[#95968a26] py-[8px] px-[20px] placeholder:text-sm
    placeholder:text-gray-500" placeholder="Argun"/>
                        </div>
                        <div className="flex flex-col">
                            <label for='lastname' className="text-[#9d9c9c] uppercase text-[13px] font-extralight mb-[5px]">Last Name</label>
                            <input type="text" id='lastname' className="outline-0 focus:border-[#b89359]
    focus:ring-1
    focus:ring-[#b89359]
    transition-all
    duration-300 bg-[#95968a26] py-[8px] px-[20px] placeholder:text-sm
    placeholder:text-gray-500" placeholder="Sharma"/>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] mb-[20px]">
                        <div className="flex flex-col">
                            <label for='email' className="text-[#9d9c9c] uppercase text-[13px] font-extralight mb-[5px]">Email Address</label>
                            <input type="email" id='email' className="outline-0 focus:border-[#b89359]
    focus:ring-1
    focus:ring-[#b89359]
    transition-all
    duration-300 bg-[#95968a26] py-[8px] px-[20px] placeholder:text-sm
    placeholder:text-gray-500" placeholder="abc@gmail.com"/>
                        </div>
                        <div className="flex flex-col">
                            <label for='phone' className="text-[#9d9c9c] uppercase text-[13px] font-extralight mb-[5px]">Phone Number</label>
                            <input type="tel" id='phone' className="outline-0 focus:border-[#b89359]
    focus:ring-1
    focus:ring-[#b89359]
    transition-all
    duration-300 bg-[#95968a26] py-[8px] px-[20px] placeholder:text-sm
    placeholder:text-gray-500" placeholder="+91 14399834759"/>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] mb-[20px]">
                        <div className="flex flex-col">
                            <label for='startDate' className="text-[#9d9c9c] uppercase text-[13px] font-extralight mb-[5px]">Check-in Date</label>
                            <input type="date" id='startDate' className="outline-0 focus:border-[#b89359]
    focus:ring-1
    focus:ring-[#b89359]
    transition-all
    duration-300 bg-[#95968a26] py-[8px] px-[20px] placeholder:text-sm
    placeholder:text-gray-500" placeholder="dd-mm-yy"/>
                        </div>
                        <div className="flex flex-col">
                            <label for='endDate' className="text-[#9d9c9c] uppercase text-[13px] font-extralight mb-[5px]">Check-out Date</label>
                            <input type="date" id='endDate' className="outline-0 focus:border-[#b89359]
    focus:ring-1
    focus:ring-[#b89359]
    transition-all
    duration-300 bg-[#95968a26] py-[8px] px-[20px] placeholder:text-sm
    placeholder:text-gray-500" placeholder="dd-mm-yy"/>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] mb-[20px]">
                        <div className="flex flex-col">
                            <label for='guest' className="text-[#9d9c9c] uppercase text-[13px] font-extralight mb-[5px]">Guests</label>
                          <select
  className="
    outline-0
    border
    border-transparent
    focus:border-[#b89359]
    focus:ring-1
    focus:ring-[#b89359]
    transition-all
    duration-300
    bg-[#95968a26]
    py-[8px]
    px-[20px]
  "
>
  <option className="bg-[#2b241d] text-white">Select</option>
  <option className="bg-[#2b241d] text-white">1 Guest</option>
  <option className="bg-[#2b241d] text-white">2 Guests</option>
  <option className="bg-[#2b241d] text-white">3 Guests</option>
  <option className="bg-[#2b241d] text-white">4 Guests</option>
  <option className="bg-[#2b241d] text-white">5 Guests</option>
</select>
                        </div>
                       <div className="flex flex-col">
                            <label for='suite' className="text-[#9d9c9c] uppercase text-[13px] font-extralight mb-[5px]">Suite Type</label>
                          <select
  className="
    outline-0
    border
    border-transparent
    focus:border-[#b89359]
    focus:ring-1
    focus:ring-[#b89359]
    transition-all
    duration-300
    bg-[#95968a26]
    py-[8px]
    px-[20px]
  "
>
  <option className="bg-[#2b241d] text-white">Select</option>
  <option className="bg-[#2b241d] text-white">Hillview Suite</option>
  <option className="bg-[#2b241d] text-white">Heritage Haveli Suite</option>
  <option className="bg-[#2b241d] text-white">Royal Pool Villa</option>
  <option className="bg-[#2b241d] text-white">Honeymoon Pavilion</option>
</select>
                        </div>
                    </div>
                 <div className="flex flex-col">
                    <label for='suite' className="text-[#9d9c9c] uppercase text-[13px] font-extralight mb-[5px]">Special Requests</label>
                    <textarea className="outline-0
    border
    border-transparent
    focus:border-[#b89359]
    focus:ring-1
    focus:ring-[#b89359]
    transition-all
    duration-300
    bg-[#95968a26]
    py-[5px]
    px-[10px] w-full h-[150px]" placeholder="Let us know"/> 
                 </div>
                 <button className='uppercase font-semibold text-[12px] cursor-pointer w-full py-[12px] mt-[20px]   text-black bg-[#c59d5f]  '>Send Enquiry</button>
                </div>
                
            </div>
            <h1 className="text-center mt-[20px]">
            © Copyright NiceHotel. All Rights Reserved
            </h1>
        </section>
    )
}