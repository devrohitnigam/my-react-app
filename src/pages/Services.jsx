function Services() {

  const services = [
    "Web Development",
    "UI/UX Design",
    "Ecommerce Solutions",
    "SEO Optimization",
    "Digital Marketing",
    "Website Maintenance",
  ];

  return (
    <div>

      {/* Banner */}
      <section className="bg-black text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Our Services
        </h1>

        <p className="text-gray-300 text-lg">
          We provide complete digital solutions.
        </p>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-8">

            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md border hover:shadow-2xl transition"
              >
                <h2 className="text-2xl font-bold mb-4">
                  {service}
                </h2>

                <p className="text-gray-600 leading-7">
                  Professional {service.toLowerCase()} services for businesses.
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  )
}

export default Services