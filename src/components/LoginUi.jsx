import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import LoginPage from "./LoginPage";
// If you have your Firebase auth logic, import it here:
// import { auth } from "../firebaseConfig";
// import { signInWithEmailAndPassword } from "firebase/auth";

const LoginUi = () => {
  const navigate = useNavigate();

  // 1. Add state to control whether the modal is open or closed
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="min-h-screen font-sans relative">
      {/* --- HEADER --- */}
      {/* Note: Ensure padding is standard Tailwind like px-8 or px-16. px-15 requires a custom config. */}
      <div className="flex justify-between items-center px-8 lg:px-16 py-10 relative z-10">
        <div
          className="flex items-center gap-3 shrink-0 cursor-pointer group"
          onClick={() => navigate("/")}
        >
          <img
            src="/logo.svg"
            alt="Me Chef Logo"
            className="h-10 w-10 object-cover rounded-xl shadow-md shadow-[#628141]/20 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-xl font-black tracking-tight text-[#1B211A]">
            Chef
          </span>
        </div>

        <nav className="font-sans font-bold hidden md:block">
          <ul className="flex justify-between items-center gap-10">
            <li className="cursor-pointer hover:text-[#628141] transition">
              How-to
            </li>
            <li className="cursor-pointer hover:text-[#628141] transition">
              About
            </li>
            <li className="cursor-pointer hover:text-[#628141] transition">
              Contact Us
            </li>
          </ul>
        </nav>

        {/* 2. Change <Link> to a <button> that triggers the modal state */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="cursor-pointer text-[#628141] px-5 py-3 
                     hover:bg-[#496329] hover:text-white hover:rounded-full font-bold "
        >
          Login
        </button>
      </div>

      {/* --- BACKGROUND ARCHES --- */}
      <div className="fixed inset-x-0 bottom-0 z-0 pointer-events-none h-[30vh] mx-4 sm:mx-10 lg:mx-20 bg-[#628141] rounded-t-[2rem] lg:rounded-t-4xl">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] lg:w-[85%] 
                        h-[70vh] bg-[#ebd5ab] 
                        border-x border-t border-black rounded-t-4xl 
                        lg:rounded-t-4xl shadow-xl overflow-hidden">
          <img
            src="/loginPageImg.png"
            alt="cooking"
            className="w-full h-full object-cover
             rounded-t-3xl lg:rounded-t-4xl"
          />
        </div>
      </div>

      {/* --- LOGIN MODAL --- */}
      {/* 3. Conditionally render this full-screen overlay when isModalOpen is true */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          onClick={() => setIsModalOpen(false)} // Clicking the dark background closes the modal
        >
          {/* Modal Container */}
          <div
            className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-[30px] p-2 sm:p-10 shadow-2xl border border-white relative"
            onClick={(e) => e.stopPropagation()} // Prevents clicks inside the form from closing the modal
          >
            {/* Close Button ("X") */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-black/50 hover:text-black bg-black/5 hover:bg-black/10 rounded-full transition cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>

            {/* Form Content */}
            <LoginPage />
          </div>
        </div>
      )}
    </main>
  );
};

export default LoginUi;
