import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaGripLines } from "react-icons/fa";
import logo from "/pic1.jpg";
import { useSelector, useDispatch } from "react-redux";
import { authActions } from "../store/auth";

const Navbar = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  // Updated links array with the Chatbot link
  let links = [
    { title: "Home", link: "/" },
    { title: "All Books", link: "/all-books" },
    { title: "Cart", link: "/cart" },
    { title: "Profile", link: "/profile" },
    { title: "Admin Profile", link: "/profile" },
    { title: "Chatbot", link: "http://localhost:5000/chatbot" }, // Chatbot added here
  ];

  // Conditionals based on logged-in status and role
  if (!isLoggedIn) {
    links.splice(2, 3); // Removes Cart and Profile links if not logged in
  }
  if (isLoggedIn && role === "user") {
    links.splice(4, 1); // Removes Admin Profile link for regular users
  }
  if (isLoggedIn && role === "admin") {
    links.splice(2, 2); // Removes Cart and Profile for admin users
  }

  const handleLogout = () => {
    localStorage.clear();
    dispatch(authActions.logout());
  };

  const [MobileNav, setMobileNav] = useState("hidden");

  return (
    <>
      <nav className="z-50 bg-zinc-800 text-white px-8 py-4 flex items-center justify-between relative">
        <div className="flex items-center">
          <img className="h-8 me-2" src={logo} alt="LOGO" />
          <Link to="/" className="text-2xl font-semibold">
            NovelNook
          </Link>
        </div>
        <div className="nav-links-novelnook block md:flex items-center gap-4">
          <div className="hidden md:flex gap-4">
            {links.map((items, i) => {
              const isExternal = items.link.startsWith("http");
              return isExternal ? (
                <a
                  href={items.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-all duration-300"
                  key={i}
                >
                  {items.title}
                </a>
              ) : (
                <Link
                  to={items.link}
                  className="hover:text-blue-500 transition-all duration-300"
                  key={i}
                >
                  {items.title}
                </Link>
              );
            })}
          </div>
          {!isLoggedIn ? (
            <div className="hidden md:flex gap-4">
              <Link
                to="/login"
                className="px-4 py-1 bg-zinc-600 border border-blue-700 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-1 border border-blue-700 rounded bg-zinc-600 hover:bg-white hover:text-zinc-800 transition-all duration-300"
              >
                SignUp
              </Link>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              className="hidden md:block px-4 py-1 border border-blue-700 rounded bg-zinc-600 hover:bg-white hover:text-zinc-800 transition-all duration-300"
            >
              Logout
            </button>
          )}
          <button
            className="text-white text-2xl hover:text-zinc-400 block md:hidden"
            onClick={() =>
              setMobileNav(MobileNav === "hidden" ? "block" : "hidden")
            }
          >
            <FaGripLines />
          </button>
        </div>
      </nav>
      <div
        className={`${MobileNav} bg-zinc-800 h-screen absolute top-0 left-0 w-full z-40 flex flex-col items-center justify-center`}
      >
        {links.map((items, i) => {
          const isExternal = items.link.startsWith("http");
          return isExternal ? (
            <a
              href={items.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-3xl mb-6 font-semibold hover:text-blue-500 transition-all duration-300"
              key={i}
              onClick={() => setMobileNav("hidden")}
            >
              {items.title}
            </a>
          ) : (
            <Link
              to={items.link}
              className="text-white text-3xl mb-6 font-semibold hover:text-blue-500 transition-all duration-300"
              key={i}
              onClick={() => setMobileNav("hidden")}
            >
              {items.title}
            </Link>
          );
        })}
        {!isLoggedIn ? (
          <>
            <Link
              to="/login"
              className="text-2xl text-white font-semibold mb-6 px-4 py-1 bg-zinc-600 border border-blue-700 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="text-2xl text-white font-semibold mb-6 px-4 py-1 border border-blue-700 bg-zinc-600 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
            >
              SignUp
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="text-2xl text-white font-semibold mb-6 px-4 py-1 border border-blue-700 bg-zinc-600 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300"
          >
            Logout
          </button>
        )}
      </div>
    </>
  );
};

export default Navbar;
