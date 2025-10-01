import React from 'react'

const Feautres = () => {
   const features = [
  { title: "Speaking Practice", desc: "Daily speaking sessions with certified trainers." },
  { title: "Mock Tests", desc: "Weekly mock tests to prepare for the real exam." },
  { title: "All Band Scores", desc: "Training for students at every band level." },
  { title: "Expert Guidance", desc: "Learn with proven strategies and personalized mentoring." },
];
  return (
    <section className="px-6 md:px-16 py-16 bg-white" id="feautres">
      <h3 className="text-3xl sm:text-4xl font-bold text-center mb-10">Our Features</h3>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {features.map((f, i) => (
          <div key={i} className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-md transition text-center">
            <h4 className="text-xl font-semibold text-blue-600">{f.title}</h4>
            <p className="mt-2 text-gray-600 text-sm sm:text-base">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Feautres;