import { Link } from "react-router-dom";

function Home() {

  const services = [
    "Web Development",
    "UI/UX Design",
    "Ecommerce Solutions",
    "SEO Optimization",
    "Digital Marketing",
    "Website Maintenance",
  ];

  const faqs = [
    {
      question: "What services do you provide?",
      answer:
        "We provide web development, design, ecommerce, SEO, and marketing solutions.",
    },
    {
      question: "Do you create responsive websites?",
      answer:
        "Yes, all our websites are mobile-friendly and fully responsive.",
    },
    {
      question: "How long does a project take?",
      answer:
        "Project timelines depend on requirements, but most projects take 1–4 weeks.",
    },
  ];

  return (
    <>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight max-w-3xl">
            Build Modern Websites For Your Business
          </h2>

          <p className="mt-6 text-lg max-w-2xl text-gray-200">
            We create high-quality websites and digital experiences to help your
            business grow online.
          </p>

          <div className="mt-8 flex gap-4">
            <Link to="/contact" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold">
              Get Started
            </Link>

            <Link to="/about" className="border border-white hover:bg-white hover:text-black px-6 py-3 rounded-xl font-semibold transition">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
              alt="About"
              className="rounded-2xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6">About Us</h2>

            <p className="text-gray-600 leading-8">
              We are a creative digital agency focused on building modern,
              scalable, and user-friendly websites for businesses worldwide.
              Our mission is to deliver high-quality solutions that help brands
              grow faster online.
            </p>
          </div>

        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold">Our Services</h2>

            <p className="text-gray-600 mt-4">
              We provide complete digital solutions for your business.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition cursor-pointer border"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {service}
                </h3>

                <p className="text-gray-600 leading-7">
                  Professional {service.toLowerCase()} solutions tailored for
                  your business needs.
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-20 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-6">
            Ready To Grow Your Business?
          </h2>

          <p className="text-lg text-blue-100 mb-8">
            Contact us today and let’s build something amazing together.
          </p>

          <a href="/contact" className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 trasition">
            Contact Now
          </a>

        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow"
              >
                <h3 className="text-xl font-semibold mb-3">
                  {faq.question}
                </h3>

                <p className="text-gray-600 leading-7">
                  {faq.answer}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          <div>
            <h2 className="text-4xl font-bold mb-6">
              Contact Us
            </h2>

            <p className="text-gray-600 leading-8 mb-8">
              Feel free to contact us for any project or business inquiry.
            </p>

            <div className="space-y-4 text-lg">
              <p><strong>Email:</strong> info@example.com</p>
              <p><strong>Phone:</strong> +91 9876543210</p>
              <p><strong>Address:</strong> New Delhi, India</p>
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

    </>
  )
}

export default Home