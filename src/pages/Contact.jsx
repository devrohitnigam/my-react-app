function Contact() {
  return (
    <div>

      {/* Banner */}
      <section className="bg-black text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Contact Us
        </h1>

        <p className="text-gray-300 text-lg">
          Get in touch with our team.
        </p>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div>

            <h2 className="text-4xl font-bold mb-6">
              Let's Talk
            </h2>

            <p className="text-gray-600 leading-8 mb-8">
              Contact us for any project or business inquiry.
            </p>

            <div className="space-y-4 text-lg">
              <p><strong>Email:</strong> info@example.com</p>
              <p><strong>Phone:</strong> +91 9876543210</p>
              <p><strong>Address:</strong> New Delhi, India</p>
            </div>

            {/* Map */}
            <div className="mt-8 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923044187!2d77.0688997603381!3d28.52728034325745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2ff00000001%3A0x7c3f5d0f0e0c1f2d!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                width="100%"
                height="300"
                className="border-0"
                loading="lazy"
              ></iframe>
            </div>

          </div>

          {/* Form */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">

            <form className="space-y-6">

              <div>
                <label className="block mb-2 font-medium">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border rounded-xl px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border rounded-xl px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message"
                  className="w-full border rounded-xl px-4 py-3 outline-none"
                ></textarea>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold">
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>

    </div>
  )
}

export default Contact