import React from 'react'

const Blog = () => {
  return (
    <section className="bg-white py-16" id="blog">
  <div className="container mx-auto px-6 lg:px-20">
    {/* Section Title */}
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-blue-900">
        ElectricServe <span className="text-yellow-500">Blog</span>
      </h2>
      <p className="text-gray-600 mt-4">
        Stay updated with the latest electrical tips, trends, and innovations
        from our experts.
      </p>
    </div>
    {/* Blog Grid */}
    <div className="grid md:grid-cols-3 gap-8">
      {/* Featured Blog */}
      <div className="md:col-span-2 relative group overflow-hidden rounded-2xl shadow-lg">
 <img src="electrical-hazards.png" 
             alt="Electrical Work" 
          className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
          <span className="text-yellow-400 text-sm">Feb 14, 2025 • Safety</span>
          <h3 className="text-white text-2xl font-semibold mt-2">
            How to Avoid Common Electrical Hazards at Home
          </h3>
          <a
            href="#"
            className="text-yellow-400 mt-2 font-medium hover:underline"
          >
            Read More →
          </a>
        </div>
      </div>
      {/* Side Blogs */}
      <div className="space-y-6">
        {/* Blog 1 */}
        <div className="relative group overflow-hidden rounded-2xl shadow-lg">
          <img
            src="Home Electrical.png"
            alt="Wiring Upgrade"
            className="w-full h-[190px] object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
            <span className="text-yellow-400 text-sm">
              Jan 30, 2025 • Upgrades
            </span>
            <h4 className="text-white text-lg font-semibold">
              Why Home Wiring Upgrades Are a Smart Investment
            </h4>
          </div>
        </div>
        {/* Blog 2 */}
        <div className="relative group overflow-hidden rounded-2xl shadow-lg">
          <img
            src="Energy Saving.png"
            alt="Energy Saving"
            className="w-full h-[190px] object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
            <span className="text-yellow-400 text-sm">
              Jan 12, 2025 • Energy
            </span>
            <h4 className="text-white text-lg font-semibold">
              10 Easy Ways to Save Electricity This Year
            </h4>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  )
}

export default Blog