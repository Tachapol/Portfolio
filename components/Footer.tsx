const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 border-t border-gray-800">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-400">
          © {currentYear} Data Portfolio. Built with Next.js & Tailwind CSS.
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Designed and developed with 💜 for data enthusiasts
        </p>
      </div>
    </footer>
  );
};

export default Footer;
