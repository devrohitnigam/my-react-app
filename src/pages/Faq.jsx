function Faq() {

  const faqs = [
    {
      question: "What services do you provide?",
      answer:
        "We provide web development, ecommerce, SEO, and digital marketing services.",
    },
    {
      question: "Do you build responsive websites?",
      answer:
        "Yes, all websites are mobile-friendly and responsive.",
    },
    {
      question: "How long does a project take?",
      answer:
        "Usually between 1–4 weeks depending on project size.",
    },
  ];

  return (
    <div>

      {/* Banner */}
      <section className="bg-black text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-4">
          FAQ
        </h1>

        <p className="text-gray-300 text-lg">
          Frequently asked questions.
        </p>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">

          <div className="space-y-6">

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow"
              >
                <h3 className="text-2xl font-semibold mb-3">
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

    </div>
  )
}

export default Faq