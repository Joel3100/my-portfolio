export default function About() {
  const strengths = [
    "Clean Code",
    "Responsive Design",
    "Attention to Detail",
    "Fast Learner",
    "Problem Solving",
  ];

  return (
    <section id="about" className="max-w-6xl px-6 py-24 mx-auto scroll-mt-20">
      <div className="grid items-start gap-12 md:grid-cols-3">
        {/* Text content */}
        <div className="md:col-span-2">
          <h2 className="mb-6 text-3xl font-bold text-gray-900">About Me</h2>

          <p className="mb-4 text-lg leading-relaxed text-gray-600">
            I'm Eyuel, a Computer Science student and self-taught full-stack web developer passionate about building modern, responsive, and user-friendly web applications. I work across the frontend and backend, turning ideas and designs into clean, functional, and production-ready applications.
          </p>

          <p className="mb-4 text-lg leading-relaxed text-gray-600">
            I specialize in technologies like React, TypeScript, Tailwind CSS, Node.js, and PostgreSQL, with a focus on creating reliable solutions that provide a great user experience.
          </p>

          <p className="text-lg leading-relaxed text-gray-600 ">
            I'm currently open to freelance opportunities, helping individuals, startups, and businesses bring their ideas to life—from converting Figma designs into responsive websites to building complete full-stack web applications from scratch.
          </p>
        </div>

        {/* Strengths card */}
        <div className="p-6 border border-gray-200 bg-gray-50 rounded-2xl">
          <h3 className="mb-4 text-sm font-semibold tracking-wide text-gray-500 uppercase">
            Strengths
          </h3>
          <div className="flex flex-wrap gap-3">
            {strengths.map((strength) => (
              <span
                key={strength}
                className="px-4 py-2 text-sm font-medium text-blue-700 rounded-full bg-blue-50"
              >
                {strength}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}