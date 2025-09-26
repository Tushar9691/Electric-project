import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Contact = () => {
  const API_URL = 'http://localhost:3006/user';
  const [ContactuserData, SetContactuserData] = useState({
    name: "",
    email: "",
    Phone: "",
    Message: ""
  });

  const handlechange = (e) => {
    const { name, value } = e.target;
    SetContactuserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

const onSubmit = async (e) => {
  e.preventDefault();
  try {
    let res = await axios.get(API_URL);
    let response = res.data;

    if (response.find((u) => u.email === ContactuserData.email)) {
      toast.info("Contact already in use", {
        position: "top-center",
        theme: "dark"
      });
      return; 
    }

    await axios.post(API_URL, ContactuserData);
    toast.success("Contact successfully", {
      position: "top-center",
      theme: "dark"
    });

    // ✅ Reset form fields
    SetContactuserData({
      name: "",
      email: "",
      Phone: "",
      Message: ""
    });

  } catch (error) {
    console.log(error);
  }
};


  return (
    <>
      <header className="bg-gradient-to-r from-indigo-900 via-blue-800 to-indigo-700 text-white py-6 shadow-lg">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl font-bold">Contact ElectricServe</h1>
          <p className="text-sm mt-1">
            We are here to help you with all your electrical needs
          </p>
        </div>
      </header>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          {/* Left Side */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
            <p className="mb-6 text-gray-600">
              Have a question, need a service, or want to work with us? Fill out the
              form or contact us through the details below.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="bg-indigo-100 text-indigo-600 p-3 rounded-full">
                  📍
                </span>
                <p>123 ElectricServe Street, Bhopal, India</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="bg-indigo-100 text-indigo-600 p-3 rounded-full">
                  📞
                </span>
                <p>+91 9691669983</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="bg-indigo-100 text-indigo-600 p-3 rounded-full">
                  📧
                </span>
                <p>support@electricserve.com</p>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <form className="space-y-5" onSubmit={onSubmit}>
              <div>
                <label className="block font-medium mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={ContactuserData.name}
                  onChange={handlechange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={ContactuserData.email}
                  onChange={handlechange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Phone</label>
                <input
                  type="text"
                  name="Phone"
                  placeholder="+91 XXXXXXXXXX"
                  value={ContactuserData.Phone}
                  onChange={handlechange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Message</label>
                <textarea
                  name="Message"
                  rows={4}
                  placeholder="Write your message..."
                  value={ContactuserData.Message}
                  onChange={handlechange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="w-full h-72 mt-10">
        <iframe
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.1971550022825!2d77.4183!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c5fb28d1c97c5%3A0xf4d8ffef70dfce0f!2sBhopal!5e0!3m2!1sen!2sin!4v1613462265567!5m2!1sen!2sin"
        ></iframe>
      </section>
    </>
  );
};

export default Contact;
