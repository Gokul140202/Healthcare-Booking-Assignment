import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import DoctorProfile from "./pages/DoctorProfile.jsx";
import Header from "./components/Header.jsx";
import BookingConfirmation from "./pages/BookingConfirmation.jsx";

const App = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/doctor/:id" element={<DoctorProfile />} />
            <Route path="/confirmation" element={<BookingConfirmation />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;