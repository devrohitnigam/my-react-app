function About() {
  return (
    <div>

      {/* Page Banner */}
      <section className="bg-black text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-4">About Us</h1>

        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Learn more about our company, mission, and the team behind our success.
        </p>
      </section>

      {/* About Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
              alt="About"
              className="rounded-2xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6">
              We Build Digital Experiences
            </h2>

            <p className="text-gray-600 leading-8 mb-6">
              We are a modern digital agency focused on creating powerful,
              scalable, and user-friendly websites for businesses worldwide.
            </p>

            <p className="text-gray-600 leading-8">
              Our team specializes in web development, UI/UX design,
              ecommerce solutions, and digital marketing strategies
              that help brands grow online.
            </p>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-3xl font-bold mb-4">Our Mission</h3>

            <p className="text-gray-600 leading-8">
              Our mission is to help businesses establish a strong digital
              presence through innovative and modern web solutions.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-3xl font-bold mb-4">Our Vision</h3>

            <p className="text-gray-600 leading-8">
              We aim to become a trusted global digital partner by delivering
              high-quality services and long-term client success.
            </p>
          </div>

        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">Our Team</h2>

            <p className="text-gray-600">
              Meet the talented people behind our company.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[1,2,3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop"
                  alt="Team"
                  className="w-full h-72 object-cover"
                />

                <div className="p-6 text-center">
                  <h3 className="text-2xl font-semibold mb-2">
                    Team Member
                  </h3>

                  <p className="text-gray-500">
                    Web Developer
                  </p>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  )
}

export default About