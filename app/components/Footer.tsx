export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-black text-white py-8 sm:py-10 md:py-12 text-center"
    >
      <p className="text-sm sm:text-base md:text-lg">
        Email: example@gmail.com
      </p>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 mt-4 text-sm sm:text-base">
        <a
          href="https://github.com/Nare1803"
          target="_blank"
          className="hover:text-gray-400 transition"
        >
          GitHub
        </a>

        <a
          href="#"
          target="_blank"
          className="hover:text-gray-400 transition"
        >
          LinkedIn
        </a>
      </div>

      <p className="text-xs sm:text-sm text-gray-500 mt-6 px-4">
        © {new Date().getFullYear()} All rights reserved.
      </p>
    </footer>
  );
}