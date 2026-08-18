import { services } from "../../data/services";

export default function Services() {
  return (
    <section id="services" className="py-24 scroll-mt-20 bg-gray-50">
      <div className="max-w-6xl px-6 mx-auto">
        <h2 className="mb-4 text-3xl font-bold text-gray-900">Services</h2>
        <p className="mb-12 text-lg text-gray-600">
          Here's how I can help bring your project to life.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-6 transition-shadow bg-white border border-gray-200 shadow-sm rounded-2xl hover:shadow-md"
            >
              <div className="flex items-center justify-center w-12 h-12 mb-4 bg-blue-50 rounded-xl">
                <service.icon className="text-2xl text-blue-600" />
              </div>
              <h3 className="mb-2 font-semibold text-gray-900">{service.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}