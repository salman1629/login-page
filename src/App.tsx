import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import LoginPage from "./components/LoginPage";
import { Outlet } from "react-router";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div
      className="
   h-screen
   w-screen
   "
    >
      <Outlet />
    </div>
  );
}

export default App;
