import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const BookService = () => {
  const API_URL = 'http://localhost:3006/user';
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    date: "",
    notes: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, formData);
      toast.success("Service booked successfully!", {
        position: "top-center",
        theme: "dark",
      });

      // ✅ Reset fields
      setFormData({
        name: "",
        email: "",
        service: "",
        date: "",
        notes: ""
      });

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!", {
        position: "top-center",
        theme: "dark",
      });
    }
  };

  return (
    <>
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 via-blue-700 to-indigo-700 text-white py-6 shadow-lg">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl font-bold">Book Electrical Service</h1>
          <p className="text-sm mt-1">
            Quick fixes, installations & certified electricians at your doorstep
          </p>
        </div>
      </header>

      {/* Section */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          {/* Left Content */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Why Book With Us?</h2>
            <p className="mb-6 text-gray-600">
              Get fast & reliable electrical services from our certified
              professionals. Choose your service, preferred date and we’ll handle
              the rest.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="bg-yellow-100 text-yellow-600 p-3 rounded-full">
                  ⚡
                </span>
                <p>Fast & Reliable Service</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="bg-blue-100 text-blue-600 p-3 rounded-full">
                  🛠
                </span>
                <p>Certified Professionals</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="bg-green-100 text-green-600 p-3 rounded-full">
                  📅
                </span>
                <p>Flexible Scheduling</p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <form className="space-y-5" onSubmit={onSubmit}>
              <div>
                <label className="block font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Service Type</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">-- Select Service --</option>
                  <option>Fan Installation</option>
                  <option>Wiring Repair</option>
                  <option>Light Setup</option>
                  <option>Switchboard Replacement</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Preferred Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Additional Notes</label>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Any specific instructions..."
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
              >
                Book Now
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default BookService;
