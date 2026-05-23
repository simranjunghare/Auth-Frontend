import { useState } from "react";
import Nav from "./components/Nav";

import Welcome from "./pages/Welcome";
import Signup from "./pages/Signup";
import Reset from "./pages/Reset";
import Otp from "./pages/Otp";
import NewPassword from "./pages/NewPassword";

import { ToastContainer } from "react-toastify";

function App() {

  const [page, setPage] = useState("welcome");

  // Store user email
  const [userEmail, setUserEmail] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#dfe9ff] to-[#f4d9ff]">

      {/* Navbar */}
      <Nav
        showCircle={page === "welcome"}
        userEmail={userEmail}
      />

      {/* Pages */}
      <div className="flex justify-center items-center px-4">

        {page === "welcome" && (
          <Welcome setPage={setPage} />
        )}

        {page === "signup" && (
          <Signup
            setPage={setPage}
            setUserEmail={setUserEmail}
          />
        )}

        {page === "reset" && (
          <Reset setPage={setPage} />
        )}

        {page === "otp" && (
          <Otp setPage={setPage} />
        )}

        {page === "newpassword" && (
          <NewPassword setPage={setPage} />
        )}

        


      </div>

      {/* Toast Messages */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

    </div>
  );
}

export default App;