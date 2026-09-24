import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth, db, googleProvider } from "../firebaseConfig";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
} from "firebase/auth";
import { ref, set } from "firebase/database";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      await updateProfile(user, { displayName: name });

      await set(ref(db, `users/${user.uid}`), {
        name: name,
        email: email,
        createdAt: Date.now(),
      });

      navigate("/");
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      await set(ref(db, `users/${user.uid}`), {
        name: user.displayName || "Chef",
        email: user.email,
        createdAt: Date.now(),
      });

      navigate("/");
    } catch (err) {
      console.error("Google Auth error:", err);
      setError("Failed to sign up with Google.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col md:flex-row font-sans bg-white overflow-hidden">
      
      {/* =========================================
          LEFT SIDE: REGISTRATION FORM (35% Width)
          ========================================= */}
      {/* Changed width to 40% on medium screens, 35% on large screens. Added a right-side shadow. */}
      <div className="w-full md:w-[40%] lg:w-[35%] min-h-screen flex flex-col items-center justify-center p-6 sm:p-12 relative z-20 bg-white shadow-[10px_0_30px_rgba(0,0,0,0.05)]">
        
        <div className="w-full max-w-sm animate-in fade-in zoom-in-95 duration-300">
          {/* Header Section */}
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <div className="h-10 w-10 bg-[#8E9C78] rounded-xl flex items-center justify-center shadow-sm">
                <img src="/logo.svg" alt="ChefMe Logo" className="h-6 w-6 object-cover" />
              </div>
            </div>
            
            <h1 className="text-3xl font-serif font-bold text-[#1B211A] mb-1" style={{ fontFamily: '"Crimson Text", serif' }}>
              Join ChefMe.
            </h1>
            <p className="text-[14px] text-[#1B211A]/70" style={{ fontFamily: '"DM Sans", sans-serif' }}>
              Start documenting your culinary heritage today.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 rounded-xl bg-red-50 p-3 text-[13px] font-medium text-red-600 border border-red-200 text-center">
              {error}
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleRegister} className="space-y-4" style={{ fontFamily: '"DM Sans", sans-serif' }}>
            
            <div>
              <label className="block text-xs font-bold text-[#1B211A] mb-1.5">
                First Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g. Gordon"
                className="w-full rounded-[14px] border border-[#1B211A]/10 bg-gray-50 px-4 py-2.5 text-sm text-[#1B211A] focus:border-[#485C11] focus:ring-2 focus:ring-[#485C11]/20 outline-none transition placeholder:text-[#1B211A]/40"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1B211A] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="chef@example.com"
                className="w-full rounded-[14px] border border-[#1B211A]/10 bg-gray-50 px-4 py-2.5 text-sm text-[#1B211A] focus:border-[#485C11] focus:ring-2 focus:ring-[#485C11]/20 outline-none transition placeholder:text-[#1B211A]/40"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1B211A] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength="6"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full rounded-[14px] border border-[#1B211A]/10 bg-gray-50 px-4 py-2.5 text-sm text-[#1B211A] focus:border-[#485C11] focus:ring-2 focus:ring-[#485C11]/20 outline-none transition placeholder:text-[#1B211A]/40"
              />
            </div>

            {/* Side-by-Side Action Buttons */}
            <div className="flex flex-row gap-3 pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 cursor-pointer flex justify-center items-center gap-2 rounded-full bg-[#485C11] px-4 py-3 text-[14px] font-bold text-white shadow-lg shadow-[#485C11]/20 transition-all hover:bg-[#1B211A] hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                {isLoading ? "Creating..." : "Create Account"}
              </button>

              <button
                onClick={handleGoogleLogin}
                disabled={isLoading}
                type="button"
                className="flex-1 cursor-pointer flex items-center justify-center gap-2 px-4 py-3 text-[14px] font-bold text-[#1B211A] bg-white border border-black/10 rounded-full hover:bg-gray-50 transition shadow-sm disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-4 h-4"
                />
                Google
              </button>
            </div>
          </form>

          {/* Footer Link */}
          <p className="mt-8 text-center text-[13px] text-[#1B211A]/70" style={{ fontFamily: '"DM Sans", sans-serif' }}>
            Already have an account?{" "}
            <Link
              to="/"
              className="text-[#485C11] hover:text-[#1B211A] font-bold transition-colors"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>

      {/* =========================================
          RIGHT SIDE: UI VISUALS (65% Width)
          ========================================= */}
      {/* Changed width to 60% on medium screens, 65% on large screens. */}
      <div className="hidden md:flex md:w-[60%] lg:w-[65%] min-h-screen bg-[#F5F2EC] relative flex-col justify-between items-center z-10">
        
        {/* Subtle top decoration matching the main UI header */}
        
        <div className="w-full flex justify-end p-10 relative z-20">
          <nav className="font-sans font-bold text-[#1B211A]/60">
            <ul className="flex gap-10">
              <li className="cursor-pointer hover:text-[#1B211A] transition-colors">How-to</li>
              <li className="cursor-pointer hover:text-[#1B211A] transition-colors">About</li>
              <li className="cursor-pointer hover:text-[#1B211A] transition-colors">Contact Us</li>
            </ul>
          </nav>
        </div>

        {/* The Arches - Positioned absolutely at the bottom of THIS specific container */}
        <div className="absolute inset-x-0 bottom-0 h-[35vh] mx-10 lg:mx-20 bg-[#628141] rounded-t-[2rem] lg:rounded-t-4xl pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-[45vh] bg-[#ebd5ab] border-x-8 border-t-8 border-black rounded-t-[2rem] lg:rounded-t-4xl shadow-xl overflow-hidden">
            <img
              src="/loginPageImg.png"
              alt="cooking"
              className="w-full h-full object-cover rounded-t-[1.5rem] lg:rounded-t-[2rem]"
            />
          </div>
        </div>

      </div>
    </main>
  );
};

export default Register;