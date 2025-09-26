import React from 'react'

const About = () => {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16" id="about">
  <div className="container mx-auto px-6 lg:px-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* Text Content */}
      <div>
        <h2 className="text-4xl font-bold text-blue-900 mb-4">
          About <span className="text-yellow-500">ElectricServe</span>
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          At ElectricServe, we provide fast, reliable, and affordable electrical
          services to keep your home and business running smoothly. From quick
          repairs to major installations, our team of certified electricians is
          committed to delivering safe, professional, and customer-focused
          solutions.
        </p>
        <div className="space-y-4">
          <div className="flex items-start">
            <span className="bg-yellow-500 text-white p-2 rounded-full mr-3">
              ⚡
            </span>
            <div>
              <h4 className="font-semibold text-blue-800">Our Mission</h4>
              <p className="text-gray-600">
                To bring safe, innovative, and timely electrical services to
                every home and business.
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <span className="bg-yellow-500 text-white p-2 rounded-full mr-3">
              🔌
            </span>
            <div>
              <h4 className="font-semibold text-blue-800">Our Vision</h4>
              <p className="text-gray-600">
                To be the most trusted and preferred electrical service provider
                in the region.
              </p>
            </div>
          </div>
        </div>
        <button className="mt-6 px-6 py-3 bg-yellow-500 text-white font-medium rounded-lg shadow hover:bg-yellow-600 transition">
          Learn More
        </button>
      </div>
      {/* Image */}
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1603126857599-73769b31c3a5"
          alt="Electrician at work"
          className="rounded-2xl shadow-lg border-4 border-white"
        />
        <div className="absolute -bottom-6 -left-6 bg-blue-900 text-white px-4 py-3 rounded-lg shadow-lg">
          <p className="text-lg font-semibold">15+ Years of Experience</p>
        </div>
      </div>
    </div>
  </div>
</section>

  )
}

export default About