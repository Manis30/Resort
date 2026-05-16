import gal1 from '../assets/gal1.webp';
import gal2 from '../assets/gal2.webp';
import gal3 from '../assets/gal3.webp';
import gal4 from '../assets/gal4.webp';
import gal5 from '../assets/gal5.webp';
import gal6 from '../assets/gal6.webp';
import gal7 from '../assets/gal7.webp';
import gal8 from '../assets/gal8.webp';
import gal9 from '../assets/gal9.webp';
export default function Gallery() {
    return (
        <section id='gallery' className="bg-[#121416] px-[20px] sm:px-[40px] md:px-[60px] lg:px-[100px] py-[20px] sm:py-[30px] md:py-[40px] lg:py-[60px]  text-[#ffffff] ">
            <div className="flex justify-center">
                <div className="text-center mb-[50px]">
                    <h1 className="text-[35px] font-medium ">Gallery</h1>
                    <p className="font-extralight">Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[2.6fr_0.7fr_0.7fr] mb-[20px] gap-[20px]">
                <div className='overflow-hidden rounded-2xl'>
                    <img src={gal1} className='h-full cursor-pointer   hover:scale-110 transition-all duration-300 rounded-2xl w-full object-contain' />
                </div>
                <div className="flex flex-col gap-[20px] h-full">
                    <div className="flex-1 overflow-hidden rounded-2xl">
                        <img
                            src={gal2}
                            className="w-full cursor-pointer   hover:scale-110 transition-all duration-300 h-full object-cover rounded-xl"
                        />
                    </div>

                    <div className="flex-1 overflow-hidden rounded-2xl">
                        <img
                            src={gal3}
                            className="w-full cursor-pointer   hover:scale-110 transition-all duration-300 h-full object-cover rounded-xl"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-[20px] h-full">
                    <div className="flex-1 overflow-hidden rounded-2xl">
                        <img
                            src={gal4}
                            className="w-full cursor-pointer   hover:scale-110 transition-all duration-300 h-full object-cover rounded-xl"
                        />
                    </div>

                    <div className="flex-1 overflow-hidden rounded-2xl">
                        <img
                            src={gal5}
                            className="w-full cursor-pointer   hover:scale-110 transition-all duration-300 h-full object-cover rounded-xl"
                        />
                    </div>
                </div>

            </div>
            <div className='grid gap-[20px] grid-cols-1 md:grid-cols-3 lg:grid-cols-4'>
                <div className="flex-1 overflow-hidden rounded-2xl">
                    <img src={gal6} className='h-full cursor-pointer   hover:scale-110 transition-all duration-300 rounded-xl w-full object-contain' />
                </div>
                <div className="flex-1 overflow-hidden rounded-2xl">
                    <img src={gal7} className='h-full cursor-pointer   hover:scale-110 transition-all duration-300 rounded-xl w-full object-contain' />
                </div>
                <div className="flex-1 overflow-hidden rounded-2xl">
                    <img src={gal8} className='h-full cursor-pointer   hover:scale-110 transition-all duration-300 rounded-xl w-full object-contain' />
                </div>
                <div className="flex-1 overflow-hidden rounded-2xl">
                    <img src={gal9} className='h-full cursor-pointer   hover:scale-110 transition-all duration-300 rounded-xl w-full object-contain' />
                </div>
            </div>
        </section>
    );
}