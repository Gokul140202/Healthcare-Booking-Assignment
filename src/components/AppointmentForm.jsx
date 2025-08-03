import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { useNavigate } from "react-router-dom";

const isEmailValid = (email) => /^\S+@\S+\.\S+$/.test(email);

const AppointmentForm = ({ doctor }) => {
  const { bookAppointment } = useContext(AppContext); // optional sync
  const navigate = useNavigate();
  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(doctor.availability[0]?.date || "");
  const [time, setTime] = useState(doctor.availability[0]?.slots[0] || "");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const slots = doctor.availability.find((a) => a.date === date)?.slots || [];
    if (!slots.includes(time)) {
      setTime(slots[0] || "");
    }
  }, [date, doctor, time]);

  const validate = () => {
    const errs = {};
    if (!patientName.trim()) errs.patientName = "Required";
    if (!email.trim() || !isEmailValid(email)) errs.email = "Valid email required";
    if (!date) errs.date = "Select a date";
    if (!time) errs.time = "Select a time";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("http://localhost:4000/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorId: doctor.id,
          patientName,
          email,
          date,
          time,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        alert(errData.error || "Failed to book appointment");
        setSubmitting(false);
        return;
      }

      const { confirmation } = await res.json();

      // Optional: keep local context in sync
      bookAppointment({
        doctorId: confirmation.doctorId,
        doctorName: confirmation.doctorName,
        patientName: confirmation.patientName,
        email: confirmation.email,
        date: confirmation.date,
        time: confirmation.time,
        bookedAt: confirmation.bookedAt,
      });

      navigate("/confirmation", {
        state: {
          doctorName: confirmation.doctorName,
          patientName: confirmation.patientName,
          date: confirmation.date,
          time: confirmation.time,
        },
      });
    } catch (err) {
      console.error("Booking error:", err);
      alert("Network error, please try again.");
      setSubmitting(false);
    }
  };

  const slotsForDate = doctor.availability.find((a) => a.date === date)?.slots || [];
  const inputClass = "w-full border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-300";
  const currentErrors = validate();
  const isValid = Object.keys(currentErrors).length === 0 && !submitting;

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded space-y-4 bg-white">
      <div>
        <label className="block font-medium">Patient Name</label>
        <input
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          className={inputClass}
          placeholder="e.g., John Doe"
        />
        {errors.patientName && <div className="text-red-500 text-sm">{errors.patientName}</div>}
      </div>
      <div>
        <label className="block font-medium">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          placeholder="you@example.com"
        />
        {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium">Date</label>
          <select value={date} onChange={(e) => setDate(e.target.value)} className={inputClass}>
            {doctor.availability.map((a) => (
              <option key={a.date} value={a.date}>
                {a.date}
              </option>
            ))}
          </select>
          {errors.date && <div className="text-red-500 text-sm">{errors.date}</div>}
        </div>
        <div>
          <label className="block font-medium">Time</label>
          <select value={time} onChange={(e) => setTime(e.target.value)} className={inputClass}>
            {slotsForDate.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.time && <div className="text-red-500 text-sm">{errors.time}</div>}
        </div>
      </div>
      <button
        type="submit"
        className="bg-indigo-600 text-white px-5 py-2 rounded-full shadow hover:bg-indigo-700 transition disabled:opacity-50"
        disabled={!isValid}
      >
        {submitting ? "Booking..." : "Confirm Appointment"}
      </button>
    </form>
  );
};

export default AppointmentForm;
