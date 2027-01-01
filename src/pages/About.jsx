import { Link } from "react-router-dom";

const About = () => {
  return (
    <section className="w-full bg-slate-50">

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -top-32 -right-20 w-80 h-80 bg-blue-600/20 blur-[100px] rounded-full"></div>
        <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full"></div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28">

          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 text-blue-400 text-sm font-semibold tracking-widest uppercase mb-6">
              <span className="w-7 h-[2px] bg-blue-500"></span>
              About TechSphere
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              Technology That
              <span className="block text-blue-500">
                Moves You Forward.
              </span>
            </h1>

            <p className="mt-6 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Discover technology that fits your lifestyle.
              At TechSphere, we bring together modern gadgets
              and a simple shopping experience to help you
              stay connected with the world.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                to="/category"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
              >
                Explore Products
                <i className="ri-arrow-right-line"></i>
              </Link>

              <a
                href="#our-story"
                className="inline-flex items-center gap-2 border border-slate-600 hover:border-blue-500 px-6 py-3 rounded-xl font-semibold transition"
              >
                Our Story
                <i className="ri-arrow-down-line"></i>
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* Our Story */}
      <div
        id="our-story"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-3 bg-blue-100 rounded-3xl rotate-3"></div>

            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000"
              alt="Modern technology products"
              className="relative w-full h-72 sm:h-96 lg:h-[460px] object-cover rounded-2xl shadow-xl"
            />

            <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md rounded-xl px-5 py-4 shadow-lg">
              <p className="text-sm text-slate-500">
                Welcome to
              </p>
              <p className="text-xl font-bold text-slate-900">
                TechSphere.
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">
              Who We Are
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mt-4 leading-tight">
              Your World of
              <span className="text-blue-600"> Technology.</span>
            </h2>

            <p className="text-slate-600 leading-relaxed mt-6">
              TechSphere is an online destination for discovering
              modern technology and everyday gadgets. We believe
              finding the right technology should be simple,
              convenient and enjoyable.
            </p>

            <p className="text-slate-600 leading-relaxed mt-4">
              From powerful laptops to smartphones, headphones
              and smartwatches, our goal is to make exploring
              technology easier for everyone.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <i className="ri-lightbulb-flash-line text-2xl text-blue-600"></i>
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Built Around Technology
                </h3>
                <p className="text-sm text-slate-500">
                  Discover. Explore. Experience.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* What We Offer */}
      <div className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">
              What We Offer
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">
              Explore the World of Tech
            </h2>

            <p className="text-slate-500 mt-4 leading-relaxed">
              Discover a range of technology products designed
              for work, entertainment and everyday life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {[
              {
                icon: "ri-macbook-line",
                title: "Laptops",
                desc: "Powerful devices for productivity and creativity."
              },
              {
                icon: "ri-smartphone-line",
                title: "Smartphones",
                desc: "Stay connected with modern mobile technology."
              },
              {
                icon: "ri-headphone-line",
                title: "Headphones",
                desc: "Explore audio products for your daily experience."
              },
              {
                icon: "ri-watch-line",
                title: "Smartwatches",
                desc: "Discover smart technology for everyday use."
              }
            ].map((item) => (
              <div
                key={item.title}
                className="group border border-slate-200 rounded-2xl p-7 hover:border-blue-300 hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition">
                  <i className={`${item.icon} text-3xl text-blue-600 group-hover:text-white transition`}></i>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-6">
                  {item.title}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed mt-3">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* Our Mission */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-24">

        <div className="bg-slate-950 rounded-3xl px-6 py-14 sm:px-12 md:py-20 text-center relative overflow-hidden">

          <div className="absolute w-72 h-72 bg-blue-600/20 blur-[100px] rounded-full -top-32 left-1/2 -translate-x-1/2"></div>

          <div className="relative max-w-3xl mx-auto">
            <i className="ri-focus-3-line text-4xl text-blue-400"></i>

            <span className="block text-blue-400 uppercase tracking-widest text-sm font-bold mt-5">
              Our Mission
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl text-white font-bold mt-4 leading-tight">
              Making Technology
              <span className="text-blue-500"> Simple for Everyone.</span>
            </h2>

            <p className="text-slate-300 mt-6 leading-relaxed">
              Our mission is to create a convenient and enjoyable
              shopping experience where people can discover
              technology that matches their needs.
            </p>

            <Link
              to="/category"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold mt-9 transition"
            >
              Start Exploring
              <i className="ri-arrow-right-line"></i>
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
};

export default About;