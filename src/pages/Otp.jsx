import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import instance from "../services/axiosConfig";

function Otp({ setPage }) {

  const [timer, setTimer] = useState(30);

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const email = localStorage.getItem("resetEmail");

  // Timer
  useEffect(() => {

    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);

  }, [timer]);

  // Handle Input Change
  const handleChange = (value, index) => {

    // Allow only numbers
    if (!/^[0-9]?$/.test(value)) return;

    const updatedOtp = [...otp];

    updatedOtp[index] = value;

    setOtp(updatedOtp);

    // Auto focus next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  // Verify OTP
  const verifyOtp = async () => {

    const finalOtp = otp.join("");

    if (finalOtp.length < 6) {
      toast.error("Enter complete OTP");
      return;
    }

    try {

      const res = await instance.post(
        "/api/auth/verify-account",
        {
          email,
          otp: finalOtp,
        }
      );

      console.log(res.data);

      if (res.data.success) {

        toast.success("OTP verified");

        localStorage.setItem("verifiedOtp", finalOtp);

        setTimeout(() => {
          setPage("newpassword");
        }, 1500);

      } else {

        toast.error(res.data.message);

      }

    } catch (error) {

      console.log(error);

      toast.error(
        error.response?.data?.message ||
        "OTP verification failed"
      );
    }
  };

  // Resend OTP
  const resendOtp = async () => {

    try {

      const res = await instance.post(
        "/api/auth/send-reset-otp",
        { email }
      );

      console.log(res.data);

      if (res.data.success) {

        setTimer(30);

        setOtp(["", "", "", "", "", ""]);

        toast.success("OTP resent");

      } else {

        toast.error(res.data.message);

      }

    } catch (error) {

      console.log(error);

      toast.error(
        error.response?.data?.message ||
        "Failed to resend OTP"
      );
    }
  };

  return (
    <div className="w-full flex justify-center mt-16">

      <div className="bg-[#07112b] w-[460px] p-10 rounded-2xl shadow-2xl">

        {/* Heading */}
        <h1 className="text-white text-4xl font-bold text-center">
          Verify OTP
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-center mt-4">
          Enter 6-digit OTP sent to email
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-center gap-3 mt-10">

          {otp.map((digit, index) => (

            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) =>
                handleChange(e.target.value, index)
              }
              className="w-14 h-14 bg-[#1d2848] rounded-xl text-center text-white text-2xl outline-none"
            />

          ))}

        </div>

        {/* Timer */}
        <p className="text-center text-gray-300 mt-5">
          OTP expires in {timer}s
        </p>

        {/* Resend */}
        {timer === 0 && (
          <button
            onClick={resendOtp}
            className="text-indigo-400 block mx-auto mt-3 hover:underline"
          >
            Resend OTP
          </button>
        )}

        {/* Verify Button */}
        <button
          onClick={verifyOtp}
          className="w-full mt-8 bg-gradient-to-r from-blue-500 to-purple-600 py-4 rounded-full text-white text-lg font-semibold hover:scale-[1.02] transition-all duration-300"
        >
          Verify OTP
        </button>

      </div>

    </div>
  );
}

export default Otp;