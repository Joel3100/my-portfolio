import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { contactLinks } from "../../data/contactLinks";

const SERVICE_ID = "service_5b5ceo8";
const TEMPLATE_ID = "template_bfIh8ri";
const PUBLIC_KEY = "pw286jIkD13UDF_el";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus("success");
        formRef.current?.reset();
      })
      .catch(() => {
        setStatus("error");
      });
  };

  return (
    <section id="contact" className="max-w-4xl px-6 py-24 mx-auto scroll-mt-20">
      <div className="mb-12 text-center">
        <h2 className="mb-4 text-3xl font-bold text-gray-900">Contact Me</h2>
        <p className="text-lg text-gray-600">
          Have a project in mind? Let's build something great together.
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-2">
        {/* Form */}
        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            rows={5}
            className="px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={status === "sending"}
            className="px-6 py-3 font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="text-sm text-green-600">Message sent! I'll get back to you soon.</p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-600">Something went wrong. Please try again.</p>
          )}
        </form>

        {/* Links */}
        <div className="flex flex-col justify-center gap-4">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.label === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 transition-colors border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <link.icon className="text-xl text-blue-600" />
              <span className="font-medium text-gray-800">{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}