export default function About() {
  const strengths = [
    "Clean & Maintainable Code",
    "Responsive Design",
    "UI/UX Focus",
    "Attention to Detail",
    "Fast Learner",
    "Problem Solving",
    "Clear Communication"
  ];

  return (
    <section id="about" className="max-w-6xl px-6 py-24 mx-auto scroll-mt-20">
      <div className="grid items-start gap-12 md:grid-cols-3">
        {/* Text content */}
        <div className="md:col-span-2">
          <h2 className="mb-6 text-3xl font-bold text-gray-900">About Me</h2>

          <p className="mb-4 text-lg leading-relaxed text-gray-600">
            I’m a Web Developer specializing in modern, responsive, and user-friendly websites. I help businesses and organizations turn their ideas or outdated websites into professional digital experiences that look great and work smoothly across desktop, tablet, and mobile.
          </p>

          <p className="mb-4 text-lg leading-relaxed text-gray-600">
            I specialize in website development, redesign, responsive UI implementation, and Figma-to-React development using React, Next.js, TypeScript, JavaScript, Tailwind CSS, and modern web technologies.
          </p>

          <p className="text-lg leading-relaxed text-gray-600 ">
            My focus is clean design, usability, performance, maintainable code, and delivering websites that effectively communicate a business's services and brand.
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