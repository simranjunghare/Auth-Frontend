import { useState } from "react";
import { Mail } from "lucide-react";
import InputField from "../components/InputField";
import { toast } from "react-toastify";
import instance from "../services/axiosConfig";

function Reset({ setPage }) {

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {

    // Empty validation
    if (email === "") {
      toast.error("Enter email");
      return;
    }

    // Email validation
    if (!email.includes("@") || !email.includes(".")) {
      toast.error("Enter valid email");
      return;
    }

    try {

      setLoading(true);

      // API Call
      const res = await instance.post(
        "/api/auth/send-reset-otp",
        { email }
      );

      console.log(res.data);

      if (res.data.success) {

        toast.success(res.data.message);

        // Save email for next page
        localStorage.setItem("resetEmail", email);

        setTimeout(() => {
          setPage("otp");
        }, 1500);

      } else {

        toast.error(res.data.message);

      }

    } catch (error) {

      console.log(error);

      toast.error(
        error.response?.data?.message ||
        "Failed to send OTP"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="w-full flex justify-center mt-16">

      <div className="bg-[#07112b] w-[420px] p-10 rounded-2xl shadow-2xl">

        {/* Heading */}
        <h1 className="text-white text-4xl font-bold text-center">
          Reset Password
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-center mt-4">
          Enter your registered email
        </p>

        {/* Input */}
        <div className="mt-8">

          <InputField
            icon={<Mail size={18} />}
            placeholder="Email id"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

        </div>

        {/* Button */}
        <button
          onClick={sendOtp}
          disabled={loading}
          className="w-full mt-8 bg-gradient-to-r from-blue-500 to-purple-600 py-4 rounded-full text-white text-lg font-semibold hover:scale-[1.02] transition-all duration-300 disabled:opacity-50"
        >
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>

      </div>

    </div>
  );
}

export default Reset;