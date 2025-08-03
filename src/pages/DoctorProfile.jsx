import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import AppointmentForm from "../components/AppointmentForm.jsx";
import AvailabilitySchedule from "../components/AvailabilitySchedule.jsx";

const DoctorProfile = () => {
  const { id } = useParams();
  const { doctors } = useContext(AppContext);
  const doctor = doctors.find((d) => d.id === id);

  if (!doctor) return <div className="p-6">Doctor not found</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      <div className="bg-white rounded-2xl shadow-md flex flex-col sm:flex-row gap-6 p-6">
        <img
          src={doctor.profileImage}
          alt={doctor.name}
          className="w-28 h-28 rounded-full object-cover border-2 border-indigo-200"
        />
        <div className="flex-1">
          <h2 className="text-2xl font-bold">{doctor.name}</h2>
          <p className="text-indigo-600 font-medium">
            {doctor.specialization}
          </p>
          <p className="mt-2 text-gray-700">{doctor.bio}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm font-medium">Status:</span>
            <span
              className={
                doctor.status === "Available Today"
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              {doctor.status}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <section>
          <h3 className="text-xl font-semibold mb-2">Availability</h3>
          <div className="bg-white p-4 rounded shadow">
            <AvailabilitySchedule availability={doctor.availability} />
          </div>
        </section>

        <section>
          <h3 className="text-xl font-semibold mb-2">Book Appointment</h3>
          <div className="bg-white p-4 rounded shadow">
            <AppointmentForm doctor={doctor} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default DoctorProfile;
