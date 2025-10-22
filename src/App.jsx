import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import InteractiveBackground from "./components/InteractiveBackground";
import "./App.css";

function App() {
  const [isLoginPage, setIsLoginPage] = useState(true);

  const handleSwitchToSignup = () => {
    setIsLoginPage(false);
  };

  const handleSwitchToLogin = () => {
    setIsLoginPage(true);
  };

  return (
    <>
      <InteractiveBackground />
      {isLoginPage ? (
        <LoginPage onSwitchToSignup={handleSwitchToSignup} />
      ) : (
        <SignupPage onSwitchToLogin={handleSwitchToLogin} />
      )}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </>
  );
}

export default App;
