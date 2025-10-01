import React from 'react'

const Hero = () => {
  return (
    
    <section className='flex flex-col-reverse md:flex-row items-center
    justify-between px-6 md:px-16 py-16bg-gray-50' id='home'>
        <div className='md:w-1/2 text-center md:text-left mt-6 md:mt-0'>
            <h2 className='3xl  sm:text-4xl md:text-5xl 
            font-bold text-gray-800 leading-tight mt-10
            '>Acheive yours Dreams ILETS Bnad Score</h2>
        <p className='mt-4 text-gray-600 text-sm sm:text-base md:text-lg'>
            Join our export-led ILETS coaching program and unlock
             your full potential in Listening, Speaking, Reading, and Writing.
        </p>
        <button className='mt-6 px-6 py-3 bg-blue border-2 rounded-lg 
        shadow hover:bg-blue-700 transition text-black'>
            Get Started
        </button>
        </div>
        <div className='md:w-1/2 flex justify-center md:justify-end mt-10'>
             <img
          src="https://www.shutterstock.com/shutterstock/photos/2505559571/display_1500/stock-vector-banner-of-ielts-web-vector-illustration-concept-with-icons-of-international-english-language-2505559571.jpg"
          alt="IELTS Banner"
          className="rounded-lg shadow-lg w-full max-w-md sm:max-w-lg md:max-w-xl"
        />
        </div>
    </section>
  )
}

export default Hero;