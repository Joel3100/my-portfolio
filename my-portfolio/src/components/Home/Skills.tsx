import { skillCategories } from "../../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24 scroll-mt-20 bg-gray-50">
      <div className="max-w-6xl px-6 mx-auto">
        <h2 className="mb-4 text-3xl font-bold text-gray-900">Skills</h2>
        <p className="mb-12 text-lg text-gray-600">
          Technologies and tools I use to bring ideas to life.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 bg-white border border-gray-200 shadow-sm rounded-2xl"
            >
              <h3 className="mb-5 text-lg font-semibold text-gray-900">
                {category.title}
              </h3>

              <ul className="space-y-4">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-3 text-gray-700">
                    <skill.icon className="text-xl text-blue-600 shrink-0" />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}