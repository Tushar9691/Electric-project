import React from 'react'

const Service = () => {
  return (
    <>
    <>
  {/* Services Section */}
  <section className="bg-gray-100 py-16" id="services">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
      <p className="text-gray-600 mb-12">
        Powering your home &amp; business with reliable electrical solutions.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Service Card 1 */}
        <div className="bg-white shadow-lg rounded-lg p-8 hover:shadow-xl transition duration-300">
          <div className="text-5xl text-blue-600 mb-4">⚡</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Residential Wiring
          </h3>
          <p className="text-gray-600">
            Safe and efficient wiring installations and repairs for homes of all
            sizes.
          </p>
        </div>
        {/* Service Card 2 */}
        <div className="bg-white shadow-lg rounded-lg p-8 hover:shadow-xl transition duration-300">
          <div className="text-5xl text-yellow-500 mb-4">🏢</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Commercial Installations
          </h3>
          <p className="text-gray-600">
            Full-scale electrical setups for offices, shops, and industrial
            buildings.
          </p>
        </div>
        {/* Service Card 3 */}
        <div className="bg-white shadow-lg rounded-lg p-8 hover:shadow-xl transition duration-300">
          <div className="text-5xl text-green-500 mb-4">💡</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Lighting Solutions
          </h3>
          <p className="text-gray-600">
            LED upgrades, landscape lighting, and smart lighting installations.
          </p>
        </div>
        {/* Service Card 4 */}
        <div className="bg-white shadow-lg rounded-lg p-8 hover:shadow-xl transition duration-300">
          <div className="text-5xl text-red-500 mb-4">🔧</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Electrical Repairs
          </h3>
          <p className="text-gray-600">
            Fast and professional troubleshooting for all your electrical
            issues.
          </p>
        </div>
        {/* Service Card 5 */}
        <div className="bg-white shadow-lg rounded-lg p-8 hover:shadow-xl transition duration-300">
          <div className="text-5xl text-purple-500 mb-4">🔋</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            EV Charger Installation
          </h3>
          <p className="text-gray-600">
            Install home and commercial EV charging stations with ease.
          </p>
        </div>
        {/* Service Card 6 */}
        <div className="bg-white shadow-lg rounded-lg p-8 hover:shadow-xl transition duration-300">
          <div className="text-5xl text-indigo-500 mb-4">📞</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            24/7 Emergency Support
          </h3>
          <p className="text-gray-600">
            We’re just a call away in case of any urgent electrical failure.
          </p>
        </div>
      </div>
    </div>
  </section>
</>

    
    </>
  )
}

export default Service