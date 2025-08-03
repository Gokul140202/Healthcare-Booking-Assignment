import React from "react";
import { Link } from "react-router-dom";

const statusStyles = {
  "Available Today": "bg-green-100 text-green-800",
  "Fully Booked": "bg-red-100 text-red-800",
  "On Leave": "bg-yellow-100 text-yellow-800",
};

const DoctorCard = ({ doctor }) => (
  <div className="bg-white rounded-2xl shadow-md p-5 flex gap-5 hover:shadow-xl transition relative overflow-hidden">
    <img
      src={doctor.profileImage}
      alt={doctor.name}
      className="w-20 h-20 rounded-full object-cover border-2 border-indigo-100"
    />
    <div className="flex-1">
      <div className="flex flex-col sm:flex-row justify-between">
        <div>
          <h3 className="text-lg font-semibold">{doctor.name}</h3>
          <p className="text-sm text-gray-500">
            {doctor.specialization}
          </p>
        </div>
        <div className="mt-2 sm:mt-0">
          <span
            className={`text-xs font-medium px-3 py-1 rounded-full ${statusStyles[doctor.status] || "bg-gray-100 text-gray-700"}`}
          >
            {doctor.status}
          </span>
        </div>
      </div>
      <Link
        to={`/doctor/${doctor.id}`}
        className="inline-block mt-3 text-indigo-600 font-medium hover:underline"
      >
        View Profile & Book
      </Link>
    </div>
    <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-transparent rounded-l-full"></div>
  </div>
);

export default DoctorCard;
