import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Profile from "./pages/Profile";
import Login from "./pages/Login";
import CMS from "./pages/CMS";


function App() {
  useEffect(() => {
  if ("Notification" in window) {
    Notification.requestPermission().then((permission) => {
      console.log("Notification:", permission);
    });
  }
}, []);
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cms" element={<CMS />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;