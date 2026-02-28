import Image from "next/image"

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-black flex items-center justify-center px-6 pt-28 pb-16 md:pt-32 md:pb-0">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        <div className="flex flex-col items-center text-center">

          <Image
            src="/profile.jpg"
            alt="Profile"
            width={200}
            height={200}
            className="rounded-xl mb-6 shadow-lg"
          />

          <h2 className="text-2xl sm:text-4xl font-bold text-[#F1F5F9]">
            Elen Hakobyan
          </h2>

          <p className="text-[#CBD5E1] mt-2 text-lg">
            Frontend Developer
          </p>

        </div>

        <div className="text-[#CBD5E1] space-y-4 text-center md:text-left">

          <h3 className="text-2xl font-semibold text-[#F5E6D3]">
            About Me
          </h3>

             I am a passionate frontend developer who enjoys creating modern,
            responsive, and user-friendly web applications. I have experience
            working with React, Next.js, and Tailwind CSS to build clean and
            efficient interfaces.

            <br /><br />

            I am constantly learning new technologies and improving my coding
            skills to deliver high-quality software solutions. My goal is to
            combine good design principles with strong performance optimization.

            <br /><br />

            When I am not coding, I enjoy exploring new development trends,
            improving problem-solving skills, and working on personal projects
            that help me grow as a developer.

        </div>

      </div>
    </section>
  )
}