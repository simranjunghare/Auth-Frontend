import { useState } from "react";
import { Mail, Lock, User } from "lucide-react";
import InputField from "../components/InputField";
import { toast } from "react-toastify";
import instance from "../services/axiosConfig";

function Signup({ setPage, setUserEmail }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const signup = async () => {
    // Empty validation
    if (!name || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Enter valid email");
      return;
    }

    // Password validation (minimum 6 characters)
    if (password.length < 6) {
      toast.error("Password must contain at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const res = await instance.post("/api/auth/register", {
        name,
        email,
        password,
      });

      // console.log(res.data);

      // // Save email
      // setUserEmail(email);

      // toast.success("Signup successful 🎉");
      if (res.data.success) {

  setUserEmail(email);

  toast.success("Signup successful 🎉");

  setName("");
  setEmail("");
  setPassword("");

  setTimeout(() => {
    setPage("welcome");
  }, 1500);

} else {

  toast.error(res.data.message);

}

      // // Clear fields
      // setName("");
      // setEmail("");
      // setPassword("");

      // // Redirect
      // setTimeout(() => {
      //   setPage("welcome");
      // }, 1500);

    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center mt-10">

      <div className="bg-[#07112b] w-[420px] p-10 rounded-2xl shadow-2xl">

        <h1 className="text-white text-5xl font-bold text-center">
          Create Account
        </h1>

        <p className="text-gray-400 text-center mt-3">
          Create your account
        </p>

        <div className="mt-10 space-y-5">

          {/* Name */}
          <InputField
            icon={<User size={18} />}
            placeholder="Full Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Email */}
          <InputField
            icon={<Mail size={18} />}
            placeholder="Email id"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <InputField
            icon={<Lock size={18} />}
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

        </div>

        {/* Forgot Password */}
        <button
          onClick={() => setPage("reset")}
          className="text-indigo-400 mt-4 hover:underline"
        >
          Forgot password?
        </button>

        {/* Signup Button */}
        <button
          onClick={signup}
          disabled={loading}
          className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 py-4 rounded-full text-white text-lg font-semibold hover:scale-[1.02] transition-all duration-300 disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

      </div>

    </div>
  );
}

export default Signup;