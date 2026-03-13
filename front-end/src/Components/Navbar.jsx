function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-10 py-6 text-white">

      {/* Logo */}
      <div className="flex items-center gap-2 font-semibold text-lg">
        <div className="w-8 h-8 bg-purple-500 rounded flex items-center justify-center">
          S
        </div>
        Siffrum
      </div>

      {/* Center Menu */}
      <div className="hidden md:flex items-center gap-6 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full">

        <span className="cursor-pointer hover:text-purple-200">Loans</span>
        <span className="cursor-pointer hover:text-purple-200">Calculator</span>
        <span className="cursor-pointer hover:text-purple-200">Credit Score</span>
        <span className="cursor-pointer hover:text-purple-200">Pricing</span>

      </div>

      {/* Auth */}
      <div className="flex items-center gap-4">

        <button className="text-white/80 hover:text-white">
          Log in
        </button>

        <button className="bg-white text-purple-700 px-5 py-2 rounded-full font-medium">
          Sign up
        </button>

      </div>

    </nav>
  );
}

export default Navbar;