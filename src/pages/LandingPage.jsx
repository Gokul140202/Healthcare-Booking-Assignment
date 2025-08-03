// src/pages/LandingPage.jsx
import React, { useContext, useState, useMemo } from "react";
import { AppContext } from "../context/AppContext.jsx";
import DoctorCard from "../components/DoctorCard.jsx";
import SearchBar from "../components/SearchBar.jsx";

const LandingPage = () => {
  const { doctors, loadingDoctors, doctorError } = useContext(AppContext);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return doctors.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.specialization.toLowerCase().includes(q)
    );
  }, [query, doctors]);

  if (loadingDoctors) {
    return <div className="p-6 text-center">Loading doctors...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {doctorError && (
        <div className="p-4 mb-4 bg-yellow-100 text-yellow-800 rounded">
          Error loading doctors, showing fallback list.
        </div>
      )}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Book a Healthcare Appointment
        </h1>
        <p className="text-[18px] text-gray-600 mt-2">
          Browse doctors, check availability, and schedule instantly.
        </p>
      </div>

      <div className="mb-6">
        <SearchBar
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or specialization..."
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center text-gray-500">
            No doctors found.
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingPage;
