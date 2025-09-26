import React from 'react';

const HOME = () => {
  return (
    <>
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
          <div className="md:w-1/2 space-y-4">
            <h2 className="text-4xl font-bold text-blue-700">
              Reliable Electrical Services at Your Doorstep
            </h2>
            <p className="text-gray-600">
              From fan installations to complete home wiring, ElectricServe provides
              trusted and certified professionals at the tap of a button.
            </p>
            <a
              href="BookService"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
            >
              BookService
            </a>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <img
              src="https://img.freepik.com/free-vector/electrician-concept-illustration_114360-1711.jpg"
              alt="Electrician Illustration"
              className="w-full rounded-md shadow-md"
            />
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 text-gray-800">
            Watch How We Work
          </h3>
          <div className="aspect-w-16 aspect-h-9 max-w-4xl mx-auto">
            {/* <iframe
              className="rounded-md shadow-md w-full"
              src="https://www.youtube.com/embed/rhZ9NaJZb6g"
              title="Electric Services Video"
              frameBorder={0}
              allowFullScreen
            /> */}
            <iframe width="100%" height="200" src="https://www.youtube.com/embed/LTm37PYSw0g" title="How We Work for You"></iframe>

          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
            Our Services
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white p-6 rounded-md shadow-md text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1046/1046857.png"
                alt="Fan Installation"
                className="w-20 mx-auto mb-4"
              />
              <h4 className="text-xl font-semibold mb-2">Fan Installation</h4>
              <p className="text-gray-600">
                We safely install all kinds of ceiling and wall fans.
              </p>
            </div>
            <div className="bg-white p-6 rounded-md shadow-md text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/2972/2972492.png"
                alt="Wiring"
                className="w-20 mx-auto mb-4"
              />
              <h4 className="text-xl font-semibold mb-2">Home Wiring</h4>
              <p className="text-gray-600">
                Complete house or room wiring by expert electricians.
              </p>
            </div>
            <div className="bg-white p-6 rounded-md shadow-md text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1046/1046858.png"
                alt="Appliance Repair"
                className="w-20 mx-auto mb-4"
              />
              <h4 className="text-xl font-semibold mb-2">Appliance Repair</h4>
              <p className="text-gray-600">
                We repair switches, sockets, fuses, and electric appliances.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">
            About ElectricServe
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            ElectricServe is a trusted platform connecting users with certified
            electricians for all home electrical needs. We ensure quick response,
            fair pricing, and professional service.
          </p>
        </div>
      </section>

      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Need help? Reach out to our support team.
          </p>
          <a
            href="Contact"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
          >
            Contact
          </a>
        </div>
      </section>

      
    </>
  );
};

export default HOME;
