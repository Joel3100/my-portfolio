import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 text-gray-300 bg-gray-900">
      <div className="flex flex-col items-center justify-between max-w-6xl gap-6 px-6 mx-auto md:flex-row">
        <div>
          <p className="font-semibold text-white">Eyuel<span className="text-blue-600">.</span></p>
          <p className="text-sm text-gray-400">
            © {year} Eyuel Alemu. All rights reserved.
          </p>
        </div>

        <div className="flex gap-5">
          <a href="https://github.com/Joel3100" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
            <FaGithub size={20} />
          </a>
          <a href="https://linkedin.com/in/eyuel-alemu" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}