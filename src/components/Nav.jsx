function Nav({ showCircle, userEmail }) {

  return (
    <div className="flex justify-between items-center px-10 py-6">

      {/* Left Side */}
      <div className="flex items-center gap-2">

        {/* Logo */}
        <div className="flex items-center gap-1">

          <div className="w-5 h-5 bg-blue-600 skew-x-[-20deg] rounded-sm"></div>

          <div className="w-5 h-5 bg-indigo-500 skew-x-[-20deg] rounded-sm"></div>

        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-[#111827]">
          auth
        </h1>

      </div>

      {/* Right Side Avatar */}
      {showCircle && userEmail && (
        <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold">
          {userEmail[0].toUpperCase()}
        </div>
      )}

    </div>
  );
}

export default Nav;