import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <i className="ri-cpu-line text-2xl text-white" />
              </div>

              <span className="text-2xl font-bold tracking-tight">
                Tech<span className="text-blue-500">Sphere</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed mt-5 max-w-xs">
              Discover modern technology, explore exciting gadgets
              and enjoy a simple shopping experience with TechSphere.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
              >
                <i className="ri-instagram-line text-xl" />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
              >
                <i className="ri-facebook-fill text-xl" />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
              >
                <i className="ri-linkedin-fill text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-blue-400 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-blue-400 transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/category" className="hover:text-blue-400 transition">
                  Products
                </Link>
              </li>

              <li>
                <Link to="/cart" className="hover:text-blue-400 transition">
                  Shopping Cart
                </Link>
              </li>

              <li>
                <a href="/#contact" className="hover:text-blue-400 transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Categories
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">
              {[
                "Laptops",
                "Mobiles",
                "Headphones",
                "Smartwatches"
              ].map((category) => (
                <li key={category}>
                  <Link
                    to="/category"
                    className="hover:text-blue-400 transition"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Get In Touch
            </h3>

            <p className="text-sm text-slate-400 leading-relaxed">
              Have questions about our products or need shopping
              assistance? We'd love to hear from you.
            </p>

            <a
              href="/#contact"
              className="inline-flex items-center gap-2 mt-5 text-blue-400 hover:text-blue-300 font-semibold text-sm transition"
            >
              Contact Our Team
              <i className="ri-arrow-right-line" />
            </a>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mt-14 pt-7">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">

            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} TechSphere. All rights reserved.
            </p>

            <p className="text-sm text-slate-500">
              Made for technology lovers.
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;