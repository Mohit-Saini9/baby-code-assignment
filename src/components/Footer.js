import React from 'react'

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 py-6 bg-blue-600 text-white text-center" id="contact">
      <p>&copy; {new Date().getFullYear()} IELTSPro Institute. All rights reserved.</p>
      <div className="mt-2 text-sm sm:text-base">
        <p>Email: contact@ieltspro.com | Phone: +91 98765 43210</p>
        <p className="mt-1"><a href="#t" className="underline hover:text-gray-200">Privacy Policy</a></p>
      </div>
    </footer>
  )
}

export default Footer;