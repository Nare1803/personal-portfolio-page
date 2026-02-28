import Image from "next/image"

const skills = [
  {
    name: "Next.js",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v8/icons/nextdotjs.svg",
  },
  {
    name: "TypeScript",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg",
  },
  {
    name: "Tailwind CSS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
  },
  {
    name: "React",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
  },
  {
    name: "Git",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Github_logo_svg.svg",
  },
   {
    name: "Linux",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/35/Tux.svg",
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-10 px-4 bg-[#0F172A]">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-[#F1F5F9]">
          My Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {skills.map(({ name, logo }) => (
            <div
              key={name}
              className="
                bg-white/5 backdrop-blur-lg
                border border-white/10
                rounded-xl
                p-6
                text-center
                hover:border-[#F5E6D3]
                transition-all duration-300
                flex flex-col items-center gap-4
              "
            >
              <Image
                src={logo}
                alt={name + " logo"}
                width={48}
                height={48}
                className="object-contain"
              />

              <span className="text-[#CBD5E1] font-medium">
                {name}
              </span>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}