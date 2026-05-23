function Auth({ title, subtitle, children }) {
  return (
    <div className="bg-[#0b1220] text-white p-8 rounded-2xl w-[350px] shadow-xl">
      <h2 className="text-2xl font-semibold text-center">{title}</h2>
      <p className="text-sm text-gray-400 text-center mb-6">{subtitle}</p>

      {children}
    </div>
  );
}

export default Auth;