function InputField({
  icon,
  placeholder,
  type,
  value,
  onChange
}) {

  return (
    <div className="flex items-center gap-3 bg-[#1d2848] px-5 py-4 rounded-full">

      <div className="text-gray-400">
        {icon}
      </div>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="bg-transparent outline-none text-white placeholder-gray-400 w-full"
      />

    </div>
  );
}

export default InputField;