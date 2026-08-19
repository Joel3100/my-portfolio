import profileImage from "../../assets/images/profile_image.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex items-center max-w-6xl min-h-screen px-6 mx-auto scroll-mt-20"
    >
      <div className="flex flex-col items-center justify-between w-full gap-12 md:flex-row">
        {/* Text content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Hi, I'm Eyuel <span className="text-blue-600">👋</span>
          </h1>
          <h2 className="mt-3 text-xl font-medium text-blue-600 md:text-2xl">
            Full-Stack Website Developer
          </h2>
          <h3 className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-gray-500 md:text-base">
            Website Designer & Developer
          </h3>
          <p className="max-w-md mx-auto mt-5 text-lg text-gray-600 md:mx-0">
            I build modern, responsive, and reliable full-stack web applications that help businesses turn ideas into practical digital solutions.
          </p>

          <div className="flex flex-col justify-center gap-4 mt-8 sm:flex-row md:justify-start">
            <a 
              href="#contact"
              className="px-6 py-3 font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Contact Me
            </a>
            <a 
              href="/CV.pdf"
              download
              className="px-6 py-3 font-medium text-gray-800 transition-colors border-gray-300 rounded-lg hover:bg-gray-100"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="flex justify-center flex-1">
          <img 
            src={profileImage} 
            alt="Eyuel - Frontend Developer" 
            className="object-cover w-64 h-64 border-white rounded-full shadow-lg border4 md:w-80 md:h-80 ring-1 ring-gray-200"
          />
        </div>
      </div>
    </section>
  )
}