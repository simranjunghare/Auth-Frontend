function Welcome({ setPage }) {
  return (
    <div className="text-center mt-10">

      <img
        src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png"
        alt="robot"
        className="w-28 mx-auto mb-6 animate-bounce"
      />

      <h2 className="text-3xl font-semibold text-gray-800">
        Hey GreatStack! 👋🏻
      </h2>

      <h1 className="text-6xl font-bold text-[#111827] mt-3">
        Welcome to our app
      </h1>

      <p className="text-gray-600 text-lg mt-5 max-w-xl mx-auto">
        Let's start with a quick product tour and we will have you up and
        running in no time!
      </p>

      <button
        onClick={() => setPage("signup")}
        className="mt-10 px-10 py-4 border-2 border-gray-400 rounded-full text-lg font-medium hover:bg-black hover:text-white transition-all duration-300"
      >
        Get Started
      </button>

    </div>
  );
}

export default Welcome;