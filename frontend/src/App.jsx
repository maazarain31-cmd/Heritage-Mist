import React, { useState } from "react";

const initialProducts = [
  {
    id: 1,
    name: "Arban Wood",
    price: 1500,
    img: "/oud.jpg",
    qty: 10,
    category: "For Men",
    mainAccords: "Woody, Spicy",
    size: "100ml",
  },
  {
    id: 2,
    name: "Rose Bloom",
    price: 2500,
    img: "/rose.jpg",
    qty: 8,
    category: "For Women",
    mainAccords: "Floral, Sweet",
    size: "100ml",
  },
  {
    id: 3,
    name: "Floral Essence",
    price: 2000,
    img: "/jasmine.jpg",
    qty: 5,
    category: "Others",
    mainAccords: "Fresh, Light",
    size: "50ml",
  },
  {
    id: 4,
    name: "Citrus Fresh",
    price: 1800,
    img: "/vanilla.jpg",
    qty: 12,
    category: "For Women",
    mainAccords: "Citrus, Fresh",
    size: "100ml",
  },
];

export default function App() {
  const [menus, setMenus] = useState({
    shopping: false,
    category: false,
    fragrance: false,
    size: false,
    currency: false,
  });
  const toggleMenu = (menu) => setMenus({ ...menus, [menu]: !menus[menu] });

  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [view, setView] = useState("grid");
  const [logoClicked, setLogoClicked] = useState(false);

  const currencies = [
    { code: "PKR", rate: 1, symbol: "₨", flag: "🇵🇰", minPrice: 0 },
    { code: "USD", rate: 0.0036, symbol: "$", flag: "🇺🇸", minPrice: 17 },
    { code: "EUR", rate: 0.0033, symbol: "€", flag: "🇪🇺", minPrice: 16 },
    { code: "GBP", rate: 0.0029, symbol: "£", flag: "🇬🇧", minPrice: 21 },
    { code: "AED", rate: 0.013, symbol: "د.إ", flag: "🇦🇪", minPrice: 20 },
    { code: "INR", rate: 0.30, symbol: "₹", flag: "🇮🇳", minPrice: 100 },
    { code: "SAR", rate: 0.013, symbol: "﷼", flag: "🇸🇦", minPrice: 20 },
    { code: "OMR", rate: 0.0014, symbol: "﷼", flag: "🇴🇲", minPrice: 2 },
    { code: "KWD", rate: 0.0011, symbol: "د.ك", flag: "🇰🇼", minPrice: 2 },
  ];
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);

  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({ email: "", password: "" });
  const [user, setUser] = useState(null);

  // ✅ Manage selected size for each product
  const [selectedSizes, setSelectedSizes] = useState(
    Object.fromEntries(initialProducts.map((p) => [p.id, p.size]))
  );

  const addToCart = (product) => {
    const existing = cart.find((c) => c.id === product.id);
    if (existing) {
      setCart(
        cart.map((c) =>
          c.id === product.id ? { ...c, qty: c.qty + 1 } : c
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const changeQty = (id, delta) => {
    setCart(
      cart.map((c) =>
        c.id === id ? { ...c, qty: Math.max(c.qty + delta, 1) } : c
      )
    );
  };

  const clearCart = () => setCart([]);

  const handleOrder = () => {
    if (cart.length === 0) return alert("Cart is empty!");
    const updatedProducts = products.map((p) => {
      const orderedItem = cart.find((c) => c.id === p.id);
      if (orderedItem) {
        const newQty = p.qty - orderedItem.qty;
        return { ...p, qty: newQty >= 0 ? newQty : 0 };
      }
      return p;
    });
    setProducts(updatedProducts);
    alert("Order placed successfully!");
    setCart([]);
    setCartOpen(false);
  };

  const handleLogin = () => {
    if (loginData.email && loginData.password) {
      setUser({ email: loginData.email });
      setShowLogin(false);
      alert("Login successful!");
    } else alert("Enter email and password");
  };

  const handleRegister = () => {
    if (registerData.email && registerData.password) {
      setUser({ email: registerData.email });
      setShowRegister(false);
      alert("Registration successful!");
    } else alert("Enter email and password");
  };

  return (
    <div className="min-h-screen font-sans bg-gray-50">
      {/* Top Bar */}
      <div className="flex justify-between px-6 py-2 text-sm text-white bg-gray-900">
        <div>WELCOME TO Heritage Mist</div>
        <div className="flex items-center gap-4">
          {!user ? (
            <button onClick={() => setShowLogin(true)}>Sign In</button>
          ) : (
            <span>Hello, {user.email}</span>
          )}
          <button>Tracking Info</button>
          <button>Gifting</button>
        </div>
      </div>

      {/* Announcement */}
      <div className="py-2 text-sm text-center bg-yellow-100">
        Early access unlocked! Shop Winter Collection ’25 exclusively available
        online. <a href="#" className="underline">Click here</a>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        {/* Left: Search */}
        <div className="flex items-center w-1/3 gap-2">
          <input
            className="w-full px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
            placeholder="Search 'perfume'..."
          />
          <button className="px-4 py-1 text-white transition bg-gray-800 rounded-lg hover:bg-gray-700">
            Search
          </button>
        </div>

        {/* Center: Logo */}
        <div className="flex flex-col items-center w-1/3 text-center">
          <img
            src="/logo.jpg"
            alt="HeritageMist Logo"
            className={`object-cover border border-gray-300 rounded-full h-14 w-14 cursor-pointer transition-transform duration-300 ${
              logoClicked ? "scale-150" : "scale-100"
            }`}
            onClick={() => setLogoClicked(!logoClicked)}
          />
          <span className="mt-1 text-lg font-semibold tracking-wide text-gray-800">
            Heritage Mist
          </span>
        </div>

        {/* Right: Cart + Currency Dropdown */}
        <div className="flex items-center justify-end w-1/3 gap-3">
          <button
            onClick={() => setCartOpen(true)}
            className="px-3 py-1 text-white transition bg-gray-800 rounded-lg hover:bg-gray-700"
          >
            🛒 Cart ({cart.length})
          </button>

          <div className="relative inline-block">
            <button
              onClick={() => toggleMenu("currency")}
              className="flex items-center gap-1 px-3 py-1 bg-white border rounded-lg hover:bg-gray-100"
            >
              {selectedCurrency.flag} {selectedCurrency.code} <span>▾</span>
            </button>

            {menus.currency && (
              <div className="absolute right-0 z-50 mt-1 bg-white border rounded shadow-md">
                {currencies.map((c) => (
                  <button
                    key={c.code}
                    onClick={() => {
                      setSelectedCurrency(c);
                      setMenus({ ...menus, currency: false });
                    }}
                    className="flex items-center w-full gap-1 px-3 py-1 text-left hover:bg-gray-100"
                  >
                    {c.flag} {c.code}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="flex justify-center gap-6 py-3 font-medium text-gray-700 bg-gray-100 border-b">
        <button>Women</button>
        <button>Men</button>
        <button>Boys & Girls (Coming Soon)</button>
        <button>Fragrances</button>
        <button>Makeup (Coming Soon)</button>
        <button>Skincare (Coming Soon)</button>
      </div>

      {/* View Toggle */}
      <div className="flex justify-center gap-4 my-4">
        <button
          onClick={() => setView("grid")}
          className={`px-4 py-1 rounded ${
            view === "grid"
              ? "bg-gray-800 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Grid
        </button>
        <button
          onClick={() => setView("list")}
          className={`px-4 py-1 rounded ${
            view === "list"
              ? "bg-gray-800 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          List
        </button>
      </div>

      {/* Main Layout */}
      <div className="flex">
        {/* Sidebar */}
        <div className="w-1/5 p-4 bg-white shadow-md">
          <div
            className="flex justify-between mb-2 font-semibold cursor-pointer"
            onClick={() => toggleMenu("category")}
          >
            Category <span>{menus.category ? "v" : ">"}</span>
          </div>
          {menus.category && (
            <div className="pl-3 space-y-1 text-sm">
              <div>For Men</div>
              <div>For Women</div>
              <div>Others</div>
            </div>
          )}

          <div
            className="flex justify-between mt-4 mb-2 font-semibold cursor-pointer"
            onClick={() => toggleMenu("fragrance")}
          >
            Fragrance Category <span>{menus.fragrance ? "v" : ">"}</span>
          </div>
          {menus.fragrance && (
            <div className="pl-3 space-y-1 text-sm">
              <div>Long Lasting</div>
              <div>Aquatic</div>
              <div>Amber</div>
              <div>Woody</div>
              <div>Floral</div>
              <div>Oriental</div>
            </div>
          )}

          <div
            className="flex justify-between mt-4 mb-2 font-semibold cursor-pointer"
            onClick={() => toggleMenu("size")}
          >
            Size <span>{menus.size ? "v" : ">"}</span>
          </div>
          {menus.size && (
            <div className="pl-3 space-y-1 text-sm">
              <div>50ml</div>
              <div>100ml</div>
              <div>200ml</div>
            </div>
          )}
        </div>

        {/* Product Section */}
        <div
          className="grid w-4/5 gap-6 p-6"
          style={{
            gridTemplateColumns:
              view === "grid" ? "repeat(auto-fill, minmax(240px, 1fr))" : "1fr",
          }}
        >
          {products.map((p) => {
            let price = p.price * selectedCurrency.rate;
            if (price < selectedCurrency.minPrice) price = selectedCurrency.minPrice;

            const selectedSize = selectedSizes[p.id];

            return (
              <div
                key={p.id}
                className={`bg-white rounded-lg shadow-md p-4 ${
                  view === "list" ? "flex items-center gap-4" : ""
                }`}
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="object-cover w-40 h-40 rounded-md"
                />
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">{p.name}</h4>

                  <div className="flex gap-2 mt-2">
                    {["50ml", "100ml", "200ml"].map((size) => (
                      <button
                        key={size}
                        onClick={() =>
                          setSelectedSizes({
                            ...selectedSizes,
                            [p.id]: size,
                          })
                        }
                        className={`px-3 py-1 border rounded ${
                          selectedSize === size
                            ? "bg-gray-800 text-white border-gray-800"
                            : "bg-white text-gray-800 border-gray-300"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  {view === "list" && (
                    <>
                      <p>Category: {p.category}</p>
                      <p>Main Accords: {p.mainAccords}</p>
                      <p>Size: {p.size}</p>
                    </>
                  )}

                  <p className="mt-2">
                    {selectedCurrency.symbol} {price.toLocaleString()} <br />
                    <span className="text-sm text-gray-500">Stock: {p.qty}</span>
                  </p>
                  <button
                    onClick={() => addToCart({ ...p, size: selectedSize })}
                    disabled={p.qty === 0}
                    className={`mt-2 px-4 py-1 rounded-lg text-white ${
                      p.qty === 0
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gray-800 hover:bg-gray-700"
                    }`}
                  >
                    {p.qty === 0 ? "Sold Out" : "Add to Cart"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed top-0 right-0 z-50 h-full p-4 bg-white shadow-lg w-80">
          <button
            className="float-right text-xl text-gray-600"
            onClick={() => setCartOpen(false)}
          >
            ✖
          </button>
          <h3 className="mb-4 text-lg font-semibold">Cart</h3>
          {cart.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            <>
              {cart.map((item) => {
                let price = item.price * selectedCurrency.rate;
                if (price < selectedCurrency.minPrice) price = selectedCurrency.minPrice;

                return (
                  <div key={item.id} className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <img src={item.img} alt={item.name} className="w-10 h-10 rounded" />
                      <span>
                        {item.name} × {item.qty}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => changeQty(item.id, 1)}>+</button>
                      <button onClick={() => changeQty(item.id, -1)}>-</button>
                    </div>
                  </div>
                );
              })}
              <p className="mt-2 font-semibold">
                Total: {selectedCurrency.symbol}{" "}
                {cart
                  .reduce((sum, item) => {
                    let price = item.price * selectedCurrency.rate;
                    if (price < selectedCurrency.minPrice) price = selectedCurrency.minPrice;
                    return sum + price * item.qty;
                  }, 0)
                  .toLocaleString()}
              </p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={handleOrder}
                  className="flex-1 py-2 text-white bg-gray-800 rounded-lg"
                >
                  Checkout
                </button>
                <button
                  onClick={clearCart}
                  className="flex-1 py-2 text-white bg-red-600 rounded-lg"
                >
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Login & Register Modals */}
      {showLogin && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="p-6 bg-white rounded-lg shadow-lg w-80">
            <h3 className="mb-3 text-lg font-semibold">Login</h3>
            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              className="w-full px-3 py-1 mb-2 border rounded-lg"
            />
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              className="w-full px-3 py-1 mb-2 border rounded-lg"
            />
            <button
              onClick={handleLogin}
              className="w-full py-1 text-white bg-gray-800 rounded-lg"
            >
              Login
            </button>
            <p className="mt-2 text-sm text-center">
              Don’t have an account?{" "}
              <span
                onClick={() => {
                  setShowLogin(false);
                  setShowRegister(true);
                }}
                className="text-blue-500 cursor-pointer"
              >
                Register
              </span>
            </p>
          </div>
        </div>
      )}

      {showRegister && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="p-6 bg-white rounded-lg shadow-lg w-80">
            <h3 className="mb-3 text-lg font-semibold">Register</h3>
            <input
              type="email"
              placeholder="Email"
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              className="w-full px-3 py-1 mb-2 border rounded-lg"
            />
            <input
              type="password"
              placeholder="Password"
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
              className="w-full px-3 py-1 mb-2 border rounded-lg"
            />
            <button
              onClick={handleRegister}
              className="w-full py-1 text-white bg-gray-800 rounded-lg"
            >
              Register
            </button>
            <p className="mt-2 text-sm text-center">
              Already have an account?{" "}
              <span
                onClick={() => {
                  setShowRegister(false);
                  setShowLogin(true);
                }}
                className="text-blue-500 cursor-pointer"
              >
                Login
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
