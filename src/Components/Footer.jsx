import React from 'react'

const Footer = () => {
  return (
    <>

    <footer className="bg-gray-900 text-white py-10 mt-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Logo and About */}
      <div>
        <h2 className="text-2xl font-bold text-indigo-400 mb-2">
          ⚡ ElectricServe
        </h2>
        <p className="text-sm text-gray-300">
          Your trusted home electrical repair &amp; installation partner. Fast,
          reliable, and professional service.
        </p>
      </div>
      {/* Quick Links */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          <li>
            <a href="/" className="hover:text-indigo-400">
              Home
            </a>
          </li>
          <li>
            <a href="/service" className="hover:text-indigo-400">
              Services
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-indigo-400">
              About Us
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-indigo-400">
              Contact
            </a>
          </li>
        </ul>
      </div>
      {/* Services */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Our Services</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          <li>
            <a href="#" className="hover:text-indigo-400">
              Fan Installation
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-indigo-400">
              Wiring
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-indigo-400">
              Switchboard Repair
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-indigo-400">
              Full Home Inspection
            </a>
          </li>
        </ul>
      </div>
      {/* Contact Info */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
        <p className="text-sm text-gray-300">
          📍 Chanderi, Madhya Pradesh
          <br />
          📞 +91 9691669983
          <br />
          ✉️ tushaargrove01131@gmail.com
        </p>
        {/* Social Icons */}
        <div className="flex space-x-4 mt-4">
          <a href="#" className="hover:text-indigo-400 text-xl">
            <i className="fab fa-facebook" />
          </a>
          <a href="#" className="hover:text-indigo-400 text-xl">
            <i className="fab fa-twitter" />
          </a>
          <a href="#" className="hover:text-indigo-400 text-xl">
            <i className="fab fa-instagram" />
          </a>
          <a href="#" className="hover:text-indigo-400 text-xl">
            <i className="fab fa-linkedin" />
          </a>
        </div>
      </div>
    </div>
    {/* Copyright */}
    <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-4">
      © 2025 ElectricServe. All rights reserved.
    </div>
  </div>
</footer>

    </>
  )
}

export default Footer