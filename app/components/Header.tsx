export default function Header() {
  return (
    <header className="w-full bg-[#0F172A] shadow-md fixed top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-lg text-[#CBD5E1] font-bold">
          Elen Hakobyan
        </h1>

        <ul className="flex gap-4 text-sm sm:text-base">
          <li>
            <a
              href="#hero"
              className="text-[#CBD5E1] hover:text-[#F5E6D3] transition-colors duration-300"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="text-[#CBD5E1] hover:text-[#F5E6D3] transition-colors duration-300"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="text-[#CBD5E1] hover:text-[#F5E6D3] transition-colors duration-300"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}