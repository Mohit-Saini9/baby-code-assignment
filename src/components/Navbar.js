import React, { useState } from 'react'

const Navbar = () => {
    const[open,setOpen] = useState(false);
  return (
    <nav className='bg-white shadow-md sticky top-0 z-50'>
        <div className='max-w-7xl mx-auto px-6 flex justify-between
         items-center'>
            <h1 className='text-2xl font-bold text-blue-600 h-10'>FICTIONAL ILETS INSTITUTE</h1>
        <ul className=" hidden md:flex gap-6 text-gray-700 font-medium">
            <li><a href='#home ' className="hover:text-blue-600">HOME</a></li>
            <li><a href='#feautres ' className="hover:text-blue-600">FEATURES</a></li>
            <li><a href='#testimonials ' className="hover:text-blue-600">TESTIMONIALS</a></li>
            <li><a href='#contact ' className="hover:text-blue-600">CONTACT</a></li>
        </ul>   
        <button className=' md:hidden  p-3 py-1 text-blue-600 text-2xl font-bold
        rounded' onClick={()=>setOpen(!open)}>
            {open ? "✕" : "☰"}
        </button>
        </div>

        {
            open && (
            <ul className=" flex flex-col gap-4 px-6 pb-4 md:hidden 
            text-gray-700 font-medium " onClick={()=>setOpen(!open)}>
            <li><a href='#home'  className="hover:text-blue-600">HOME</a></li>
            <li><a href='#feautres'  className="hover:text-blue-600">FEATURES</a></li>
            <li><a href='#testimonils'  className="hover:text-blue-600">TESTIMONIALS</a></li>
            <li><a href='#contact'  className="hover:text-blue-600">CONTACT</a></li>
        </ul>   
            )
        }
    </nav>
  )
}

export default Navbar;