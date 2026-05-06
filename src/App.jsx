import { useMemo, useState } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  Star,
  Gamepad2,
  ShieldCheck,
  Truck,
  User,
  Heart,
  CreditCard,
  Bell,
  Zap,
} from "lucide-react";

export default function PauuseShop() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [isLoggedIn] = useState(true);
  const [activeBanner] = useState("MEGA GAMING SALE - UP TO 70% OFF 🔥");
  const [cartCount] = useState(2);

  const categories = ["All", "PS5", "Xbox", "PC", "Nintendo"];

  const games = [
    {
      title: "EA Sports FC 26",
      category: "PlayStation 5",
      price: "699 DH",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Call of Duty Modern Warfare",
      category: "Xbox Series X",
      price: "799 DH",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Spider-Man 2",
      category: "PlayStation 5",
      price: "749 DH",
      rating: "5.0",
      image:
        "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Cyberpunk 2077",
      category: "PC Gaming",
      price: "499 DH",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop",
    },
  ];

    const toggleWishlist = (title) => {
    setWishlist((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const filteredGames = games.filter((game) => {
    const matchesCategory =
      selectedCategory === "All" ||
      game.category.toLowerCase().includes(selectedCategory.toLowerCase());

    const matchesSearch = game.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">
      {/* TOP BANNER */}
      <div className="bg-green-500 text-black py-3 text-center font-black tracking-wide text-sm md:text-base">
        {activeBanner}
      </div>
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-green-500 p-2 rounded-2xl">
              <Gamepad2 className="text-black" />
            </div>

            <h1 className="text-3xl font-black tracking-wide text-green-400">
              Pauuse Shop
            </h1>
          </div>

          <div className="hidden lg:flex items-center gap-10 font-medium">
            <a href="#home" className="hover:text-green-400 transition">
              Home
            </a>
            <a href="#games" className="hover:text-green-400 transition">
              Games
            </a>
            <a href="#features" className="hover:text-green-400 transition">
              Features
            </a>
            <a href="#reviews" className="hover:text-green-400 transition">
              Reviews
            </a>
            <a href="#contact" className="hover:text-green-400 transition">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:flex bg-gray-900 p-3 rounded-2xl hover:bg-gray-800 transition relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-green-400 rounded-full"></span>
            </button>
            <button className="hidden md:flex bg-gray-900 p-3 rounded-2xl hover:bg-gray-800 transition">
              <Search size={20} />
            </button>

            <button className="hidden md:flex bg-gray-900 p-3 rounded-2xl hover:bg-gray-800 transition relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-green-500 text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            <button className="hidden md:flex bg-green-500 hover:bg-green-400 transition text-black px-5 py-3 rounded-2xl font-bold items-center gap-2 shadow-lg shadow-green-500/20">
              <User size={18} /> Login
            </button>

            <button className="lg:hidden bg-gray-900 p-3 rounded-2xl">
              <Menu />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="max-w-7xl mx-auto px-6 pt-10"
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-500/20 to-black border border-green-500/20 rounded-[35px] p-8">
            <p className="text-green-400 font-bold mb-3">LIMITED OFFER</p>
            <h3 className="text-3xl font-black leading-tight mb-4">
              PlayStation Mega Collection
            </h3>
            <button className="bg-green-500 text-black px-6 py-3 rounded-2xl font-black">
              Shop Deal
            </button>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-[35px] p-8">
            <p className="text-green-400 font-bold mb-3">NEW ARRIVALS</p>
            <h3 className="text-3xl font-black leading-tight mb-4">
              Xbox & PC New Releases
            </h3>
            <button className="bg-white text-black px-6 py-3 rounded-2xl font-black">
              Discover
            </button>
          </div>

          <div className="bg-gradient-to-br from-gray-950 to-black border border-gray-800 rounded-[35px] p-8">
            <p className="text-green-400 font-bold mb-3">PREMIUM</p>
            <h3 className="text-3xl font-black leading-tight mb-4">
              Join Pauuse Gold Membership
            </h3>
            <button className="border border-green-400 text-green-400 px-6 py-3 rounded-2xl font-black hover:bg-green-400 hover:text-black transition">
              Upgrade
            </button>
          </div>
        </div>
      </section>

      <section
        id="home"
        className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center"
      >
        <div>
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full text-green-400 mb-6">
            <Gamepad2 size={18} /> Best Gaming Store In Morocco
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            LEVEL UP YOUR
            <span className="text-green-400"> GAMING </span>
            EXPERIENCE
          </h2>

          <p className="text-gray-400 text-lg leading-8 max-w-2xl mb-10">
            Discover the newest PlayStation, Xbox, Nintendo, and PC games with
            unbeatable prices, fast delivery, and premium gamer experience.
          </p>

          <div className="flex flex-wrap gap-5">
            <button className="bg-green-500 hover:bg-green-400 transition text-black px-8 py-4 rounded-2xl font-black text-lg shadow-lg shadow-green-500/20">
              Shop Now
            </button>

            <button className="border border-gray-700 hover:border-green-400 hover:text-green-400 transition px-8 py-4 rounded-2xl font-bold text-lg">
              Explore Games
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-14">
            <div>
              <h3 className="text-4xl font-black text-green-400">10K+</h3>
              <p className="text-gray-500 mt-2">Happy Gamers</p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-green-400">500+</h3>
              <p className="text-gray-500 mt-2">Games Available</p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-green-400">24/7</h3>
              <p className="text-gray-500 mt-2">Support</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-green-500 blur-[120px] opacity-20" />

          <img
            src="https://images.unsplash.com/photo-1605901309584-818e25960a8f?q=80&w=1400&auto=format&fit=crop"
            alt="Gaming Setup"
            className="relative rounded-[40px] shadow-2xl border border-gray-800"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8"
      >
        <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 hover:border-green-500/40 transition">
          <Truck className="text-green-400 mb-5" size={40} />
          <h3 className="text-2xl font-bold mb-4">Fast Delivery</h3>
          <p className="text-gray-400 leading-7">
            Receive your games quickly anywhere in Morocco with secure shipping.
          </p>
        </div>

        <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 hover:border-green-500/40 transition">
          <ShieldCheck className="text-green-400 mb-5" size={40} />
          <h3 className="text-2xl font-bold mb-4">Secure Payment</h3>
          <p className="text-gray-400 leading-7">
            100% safe checkout with trusted payment methods and encryption.
          </p>
        </div>

        <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 hover:border-green-500/40 transition">
          <Star className="text-green-400 mb-5" size={40} />
          <h3 className="text-2xl font-bold mb-4">Top Rated Games</h3>
          <p className="text-gray-400 leading-7">
            Buy the hottest and most popular games with the best reviews.
          </p>
        </div>
      </section>

      {/* GAMES */}
      <section id="games" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-5xl font-black mb-3">Trending Games</h2>
            <p className="text-gray-400">
              Explore the latest and most played titles.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-2xl font-bold transition ${
                  selectedCategory === cat
                    ? "bg-green-500 text-black"
                    : "bg-gray-900 hover:bg-gray-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search your favorite game..."
            className="w-full bg-gray-950 border border-gray-800 rounded-2xl px-6 py-5 outline-none focus:border-green-400"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {filteredGames.map((game, index) => (
            <div
              key={index}
              className="bg-gray-950 border border-gray-800 rounded-[30px] overflow-hidden hover:scale-105 hover:border-green-500/30 transition duration-300 shadow-2xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={game.image}
                  alt={game.title}
                  className="h-72 w-full object-cover hover:scale-110 transition duration-500"
                />

                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-green-400 border border-green-500/20">
                  {game.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-end mb-3">
                  <button
                    onClick={() => toggleWishlist(game.title)}
                    className={`p-3 rounded-2xl transition ${
                      wishlist.includes(game.title)
                        ? "bg-green-500 text-black"
                        : "bg-gray-900 hover:bg-gray-800"
                    }`}
                  >
                    <Heart size={18} fill={wishlist.includes(game.title) ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold leading-tight">
                    {game.title}
                  </h3>

                  <div className="flex items-center gap-1 text-yellow-400 font-bold">
                    <Star size={16} fill="currentColor" />
                    {game.rating}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-8">
                  <div>
                    <p className="text-gray-500 text-sm">Price</p>
                    <h4 className="text-3xl font-black text-green-400">
                      {game.price}
                    </h4>
                  </div>

                  <button className="bg-green-500 hover:bg-green-400 transition text-black px-5 py-3 rounded-2xl font-black shadow-lg shadow-green-500/20">
                    Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-gradient-to-r from-green-500/20 to-transparent border border-green-500/20 rounded-[40px] p-10 md:p-16 text-center">
          <h2 className="text-5xl font-black mb-5">
            Join The Pauuse Community
          </h2>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10 leading-8">
            Subscribe and receive exclusive discounts, new releases, and gaming updates.
          </p>

          <div className="max-w-2xl mx-auto flex flex-col md:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-black border border-gray-700 px-6 py-5 rounded-2xl outline-none focus:border-green-400"
            />

            <button className="bg-green-500 hover:bg-green-400 transition text-black px-8 py-5 rounded-2xl font-black">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* ADMIN PREVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-5xl font-black mb-4">Admin Dashboard</h2>
            <p className="text-gray-400">
              Manage games, users, orders, and payments.
            </p>
          </div>

          <button className="bg-green-500 text-black px-7 py-4 rounded-2xl font-black">
            Open Dashboard
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8">
            <p className="text-gray-500 mb-3">Total Orders</p>
            <h3 className="text-5xl font-black text-green-400">1,245</h3>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8">
            <p className="text-gray-500 mb-3">Total Users</p>
            <h3 className="text-5xl font-black text-green-400">8,920</h3>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8">
            <p className="text-gray-500 mb-3">Revenue</p>
            <h3 className="text-5xl font-black text-green-400">92K DH</h3>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8">
            <p className="text-gray-500 mb-3">Products</p>
            <h3 className="text-5xl font-black text-green-400">560</h3>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="bg-gray-950 py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-4">Gamers Reviews</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-16">
            Thousands of gamers trust Pauuse Shop for the best gaming experience.
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-black border border-gray-800 rounded-3xl p-8">
              <div className="flex gap-1 text-yellow-400 mb-5">
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
              </div>

              <p className="text-gray-300 leading-8 mb-6">
                Best gaming shop in Morocco. Fast delivery and original games.
              </p>

              <h4 className="font-bold text-green-400">Yassine Gamer</h4>
            </div>

            <div className="bg-black border border-gray-800 rounded-3xl p-8">
              <div className="flex gap-1 text-yellow-400 mb-5">
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
              </div>

              <p className="text-gray-300 leading-8 mb-6">
                Clean design, amazing support, and prices cheaper than other stores.
              </p>

              <h4 className="font-bold text-green-400">Hamza Pro</h4>
            </div>

            <div className="bg-black border border-gray-800 rounded-3xl p-8">
              <div className="flex gap-1 text-yellow-400 mb-5">
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
              </div>

              <p className="text-gray-300 leading-8 mb-6">
                My favorite website for PlayStation games. Professional experience.
              </p>

              <h4 className="font-bold text-green-400">Omar PS5</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CHECKOUT SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="bg-gray-950 border border-gray-800 rounded-[35px] p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-green-500 p-4 rounded-2xl">
                <CreditCard className="text-black" />
              </div>

              <div>
                <h2 className="text-4xl font-black">Secure Checkout</h2>
                <p className="text-gray-400 mt-2">
                  Fast and protected payment experience.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Card Holder Name"
                className="w-full bg-black border border-gray-700 px-6 py-5 rounded-2xl outline-none focus:border-green-400"
              />

              <input
                type="text"
                placeholder="Card Number"
                className="w-full bg-black border border-gray-700 px-6 py-5 rounded-2xl outline-none focus:border-green-400"
              />

              <div className="grid grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="bg-black border border-gray-700 px-6 py-5 rounded-2xl outline-none focus:border-green-400"
                />

                <input
                  type="text"
                  placeholder="CVV"
                  className="bg-black border border-gray-700 px-6 py-5 rounded-2xl outline-none focus:border-green-400"
                />
              </div>

              <button className="w-full bg-green-500 hover:bg-green-400 transition text-black py-5 rounded-2xl text-xl font-black shadow-lg shadow-green-500/20">
                Complete Payment
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500/10 to-black border border-green-500/20 rounded-[35px] p-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-green-500 p-4 rounded-2xl">
                <Zap className="text-black" />
              </div>

              <div>
                <h2 className="text-4xl font-black">Premium Membership</h2>
                <p className="text-gray-400 mt-2">
                  Unlock exclusive gamer advantages.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-black/50 border border-gray-800 rounded-3xl p-6">
                <h3 className="text-2xl font-black text-green-400 mb-3">
                  Pauuse Gold
                </h3>

                <ul className="space-y-3 text-gray-300 leading-7">
                  <li>✔ Exclusive discounts</li>
                  <li>✔ Early access games</li>
                  <li>✔ Faster delivery</li>
                  <li>✔ VIP support</li>
                </ul>

                <button className="mt-6 bg-green-500 hover:bg-green-400 transition text-black px-7 py-4 rounded-2xl font-black w-full">
                  Join Now
                </button>
              </div>

              <div className="bg-black/50 border border-gray-800 rounded-3xl p-6">
                <p className="text-gray-400 leading-8">
                  Connected soon with Firebase Authentication, Stripe Payments,
                  Admin Dashboard, and real-time database.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-24">
        <div className="bg-gradient-to-br from-gray-950 to-black border border-gray-800 rounded-[40px] p-10 md:p-16 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black mb-4 text-green-400">
              Contact Pauuse Shop
            </h2>
            <p className="text-gray-400 text-lg">
              Need help? Send us a message anytime.
            </p>
          </div>

          <div className="grid gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-black border border-gray-700 px-6 py-5 rounded-2xl outline-none focus:border-green-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="bg-black border border-gray-700 px-6 py-5 rounded-2xl outline-none focus:border-green-400"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="bg-black border border-gray-700 px-6 py-5 rounded-2xl outline-none focus:border-green-400"
            />

            <button className="bg-green-500 hover:bg-green-400 transition text-black py-5 rounded-2xl text-xl font-black shadow-lg shadow-green-500/20">
              Send Message
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      {/* BRANDS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-black mb-5">Top Gaming Brands</h2>
          <p className="text-gray-400 text-lg">
            Trusted by the biggest gaming companies worldwide.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-10 text-center text-3xl font-black hover:border-green-500/40 transition">
            PlayStation
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-10 text-center text-3xl font-black hover:border-green-500/40 transition">
            Xbox
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-10 text-center text-3xl font-black hover:border-green-500/40 transition">
            Steam
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-10 text-center text-3xl font-black hover:border-green-500/40 transition">
            Nintendo
          </div>
        </div>
      </section>

      {/* LIVE EVENTS */}
      <section className="bg-gray-950 py-24 px-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div>
              <p className="text-green-400 font-bold mb-4">LIVE ESPORT EVENTS</p>
              <h2 className="text-6xl font-black leading-tight mb-6">
                Gaming Tournaments & Streams
              </h2>

              <p className="text-gray-400 text-lg leading-8 max-w-2xl">
                Watch live esports tournaments, discover gaming news, and join the biggest gaming community in Morocco.
              </p>
            </div>

            <div className="bg-black border border-gray-800 rounded-[40px] p-10 w-full max-w-xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-3xl font-black">Upcoming Event</h3>
                <span className="bg-green-500 text-black px-4 py-2 rounded-full font-black text-sm">
                  LIVE
                </span>
              </div>

              <div className="space-y-6">
                <div className="border border-gray-800 rounded-3xl p-6">
                  <p className="text-green-400 font-bold mb-2">CALL OF DUTY</p>
                  <h4 className="text-2xl font-black mb-2">
                    Pauuse Championship 2026
                  </h4>
                  <p className="text-gray-400">
                    Cash Prize Pool: 50,000 DH
                  </p>
                </div>

                <button className="w-full bg-green-500 hover:bg-green-400 transition text-black py-5 rounded-2xl font-black text-xl shadow-lg shadow-green-500/20">
                  Join Tournament
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black text-green-400 mb-2">
              Pauuse Shop
            </h2>
            <p className="text-gray-500">
              © 2026 All Rights Reserved.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-gray-400 font-medium">
            <a href="#">Instagram</a>
            <a href="#">TikTok</a>
            <a href="#">Discord</a>
            <a href="#">YouTube</a>
            <a href="#">Twitch</a>
            <a href="#">Twitter/X</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
