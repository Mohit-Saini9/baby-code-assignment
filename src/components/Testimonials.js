import React from 'react'

const Testimonials = () => {
     const testimonials = [
  { name: "Aman Sharma", review: "Improved band score from 5.5 to 7.0 in 2 months!" },
  { name: "Simran Kaur", review: "Mock tests really helped me boost confidence." },
  { name: "Rahul Verma", review: "Friendly trainers and practical learning. Highly recommend!" },
];
  return (
    <section className="px-6 md:px-16 py-16 bg-gray-50" id="testimonials">
      <h3 className="text-3xl sm:text-4xl font-bold text-center mb-10">Student Testimonials</h3>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <div key={i} className="p-6 bg-white rounded-xl shadow hover:shadow-md transition">
            <p className="text-gray-600 text-sm sm:text-base">“{t.review}”</p>
            <h5 className="mt-4 font-semibold text-gray-800">- {t.name}</h5>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials;