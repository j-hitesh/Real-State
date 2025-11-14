import { useState } from "react";

const PostExtras = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      q: "What type of property I can post on 99acres.com for selling/renting?",
      a: "As an owner, agent, or builder, you can post all types of residential and commercial properties for rent, lease, or sale. Millions of people search for flats, houses, plots, shops, offices, and more."
    },
    {
      q: "Is posting property for selling/renting on 99acres.com FREE?",
      a: "Yes! You can post your property listing online for free. All buyer/tenant enquiries will be shared with you directly."
    },
    {
      q: "Can I sell/rent out my property on my own without paying brokerage?",
      a: "Yes, as a property owner, you can easily post your property and connect with genuine buyers or tenants without any agents."
    },
    {
      q: "How can I rent/sell my property faster?",
      a: "Add detailed information, photos, and videos to attract more buyers. The more complete your listing, the faster it gets attention."
    },
    {
      q: "Will I get genuine buyers & tenants even with free property listings?",
      a: "Absolutely! 99acres ensures high visibility for free listings, helping you reach thousands of verified buyers and tenants."
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-6 md:px-20">
      {/* Testimonials */}
      <div className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">
          This is what other <span className="text-blue-600">Owners & Dealers</span> have to say…
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Anuj Velankar",
              place: "Owner, Gurgaon",
              text: "Great efforts and regular follow-up to get leads for my rental apartment. Because of your enthusiasm and dedication, various parties saw the house were in a positive frame of mind."
            },
            {
              name: "Mohan Rao",
              place: "Owner, Hyderabad",
              text: "I found Relationship Managers of 99acres beneficial as they responded to my issues very promptly. I will surely recommend 99acres to my family and friends."
            },
            {
              name: "Ranganath RK",
              place: "Owner, Bangalore",
              text: "The team was constantly looking for matching tenants and coordinating parties to get the deal fixed. I would recommend 99acres and rate 5/5 for the services provided."
            }
          ].map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition"
            >
              <p className="text-gray-700 mb-4">“{t.text}”</p>
              <h4 className="font-semibold text-gray-900">{t.name}</h4>
              <p className="text-sm text-gray-500">{t.place}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Benefits */}
      <div className="max-w-5xl mx-auto mb-20 text-center">
        <h3 className="uppercase text-sm font-semibold text-gray-500 mb-2">
          Additional Benefits
        </h3>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Everything 99acres does to sell or rent your property faster…
        </h2>
        <p className="text-gray-600 mb-8">
          Post free property ads on 99acres.com to find genuine buyers and
          tenants. Whether you are an owner of a house, flat, or villa, you can
          conveniently post your property online. Reach millions of people across India and abroad.
        </p>
        <button className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-700 transition">
          Begin to Post your Property
        </button>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto">
        <h3 className="uppercase text-sm font-semibold text-gray-500 mb-2">
          Know More About Posting
        </h3>
        <h2 className="text-3xl font-bold mb-10 text-gray-900">
          Frequently Asked Questions
        </h2>
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-gray-200 py-4">
            <button
              onClick={() => toggleFAQ(i)}
              className="w-full text-left flex justify-between items-center text-lg font-medium text-gray-800"
            >
              {faq.q}
              <span className="text-blue-600">
                {openIndex === i ? "−" : "+"}
              </span>
            </button>
            {openIndex === i && (
              <p className="mt-2 text-gray-600 leading-relaxed">{faq.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default PostExtras;
