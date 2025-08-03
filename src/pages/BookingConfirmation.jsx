import React, { useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";

const BookingConfirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEsc = (e) => {
      if (e.key === "Escape") navigate("/");
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [navigate]);

  if (!state) return <div className="p-6">No confirmation data.</div>;

  const { doctorName, patientName, date, time } = state;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="relative max-w-md w-full mx-auto p-6 text-center bg-white rounded shadow">
        <button
          onClick={() => navigate("/")}
          aria-label="Close"
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          ×
        </button>
        <h2 className="text-2xl font-bold mb-4">Appointment Confirmed</h2>
        <p>
          <strong>Doctor:</strong> {doctorName}
        </p>
        <p>
          <strong>Patient:</strong> {patientName}
        </p>
        <p>
          <strong>Date:</strong> {date}
        </p>
        <p>
          <strong>Time:</strong> {time}
        </p>
        <p className="mt-4 text-green-600">
          Thank you! You would receive a confirmation email.
        </p>
        <Link
          to="/"
          className="inline-block mt-6 underline text-indigo-600 font-medium"
        >
          Back to doctors list
        </Link>
      </div>
    </div>
  );
};

export default BookingConfirmation;
