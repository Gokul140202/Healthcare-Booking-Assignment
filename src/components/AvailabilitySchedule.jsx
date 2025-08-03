// src/components/AvailabilitySchedule.jsx
import React from "react";

const AvailabilitySchedule = ({ availability }) => {
  if (!availability || availability.length === 0) {
    return <p className="text-gray-600">No available slots.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {availability.map((day) => (
        <div
          key={day.date}
          className="border p-3 rounded shadow-sm bg-white"
        >
          <div className="font-medium mb-1">{day.date}</div>
          <div className="flex flex-wrap gap-2 mt-1">
            {day.slots && day.slots.length > 0 ? (
              day.slots.map((slot) => (
                <span
                  key={slot}
                  className="px-2 py-1 bg-gray-100 rounded text-sm"
                >
                  {slot}
                </span>
              ))
            ) : (
              <div className="text-sm text-gray-500">
                No slots
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AvailabilitySchedule;
