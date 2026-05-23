import { useState } from "react";
import { Lock } from "lucide-react";
import InputField from "../components/InputField";
import { toast } from "react-toastify";
import instance from "../services/axiosConfig";

function NewPassword({ setPage }) {

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const resetPassword = () => {

    // Empty validation
    if (password === "" || confirmPassword === "") {
      toast.error("Fill all fields");
      return;
    }

    // Strong password validation
    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!strongPassword.test(password)) {

      toast.error(
        "Password must contain uppercase, number & special character"
      );

      return;
    }

    // Password match validation
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // Success
    toast.success("Password reset successful 🔐");

    setTimeout(() => {
      setPage("welcome");
    }, 2000);

  };

  return (
    <div className="w-full flex justify-center mt-16">

      <div className="bg-[#07112b] w-[420px] p-10 rounded-2xl shadow-2xl">

        {/* Heading */}
        <h1 className="text-white text-4xl font-bold text-center">
          Create New Password
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-center mt-4">
          Enter your new password
        </p>

        {/* Inputs */}
        <div className="mt-8 space-y-5">

          {/* Password Input */}
          <div className="relative">

            <InputField
              icon={<Lock size={18} />}
              placeholder="New Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {
              password !== "" &&
              (
                !password.match(/[A-Z]/) ||
                !password.match(/[a-z]/) ||
                !password.match(/[0-9]/) ||
                !password.match(/[@$!%*?&]/) ||
                password.length < 8
              ) && (

                <div className="absolute left-0 mt-3 bg-white text-black text-sm p-4 rounded-xl shadow-xl w-full z-10">

                  <p className="font-semibold">
                    Password must contain:
                  </p>

                  <ul className="mt-2 space-y-1 list-disc ml-5">

                    {
                      !password.match(/[A-Z]/) && (
                        <li>One uppercase letter</li>
                      )
                    }

                    {
                      !password.match(/[a-z]/) && (
                        <li>One lowercase letter</li>
                      )
                    }

                    {
                      !password.match(/[0-9]/) && (
                        <li>One number</li>
                      )
                    }

                    {
                      !password.match(/[@$!%*?&]/) && (
                        <li>One special character</li>
                      )
                    }

                    {
                      password.length < 8 && (
                        <li>Minimum 8 characters</li>
                      )
                    }

                  </ul>

                </div>
              )
            }

          </div>

          {/* Confirm Password */}
          <InputField
            icon={<Lock size={18} />}
            placeholder="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {/* Match Validation */}
          {
            confirmPassword !== "" &&
            password !== confirmPassword && (
              <p className="text-red-400 text-sm ml-2">
                Password does not match
              </p>
            )
          }

        </div>

        {/* Reset Button */}
        <button
          onClick={resetPassword}
          className="w-full mt-8 bg-gradient-to-r from-blue-500 to-purple-600 py-4 rounded-full text-white text-lg font-semibold hover:scale-[1.02] transition-all duration-300"
        >
          Reset Password
        </button>

        {/* Back Button */}
        <button
          onClick={() => setPage("otp")}
          className="text-indigo-400 mt-5 block mx-auto hover:underline"
        >
          Back
        </button>

      </div>

    </div>
  );
}

export default NewPassword;