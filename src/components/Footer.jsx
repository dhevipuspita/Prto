const Footer = () => {
  return (
    <footer className="mt-30 py-2 border-t border-white/20 bg-white/5 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Text */}
        <p className="text-sm opacity-70 text-center md:text-left">
          © {new Date().getFullYear()} Dhevi Puspitasari. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-6 text-xl">
          <a href="https://github.com/dhevipuspita" target="_blank" className="hover:text-sky-400 transition-colors">
            <i className="ri-github-fill"></i>
          </a>
          <a href="https://instagram.com/dhevipuspitaa" target="_blank" className="hover:text-pink-400 transition-colors">
            <i className="ri-instagram-fill"></i>
          </a>
          <a href="https://www.linkedin.com/in/dhevipuspitaa" target="_blank" className="hover:text-blue-500 transition-colors">
            <i className="ri-linkedin-fill"></i>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
