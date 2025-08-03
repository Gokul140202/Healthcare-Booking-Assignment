import { createContext, useState, useEffect } from "react";
import { doctors as initialDoctors } from "../data/doctors.js";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [appointments, setAppointments] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [doctorError, setDoctorError] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("http://localhost:4000/doctors");
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
        const data = await res.json();
        setDoctors(data);
      } catch (err) {
        console.warn("Using fallback doctors. API error:", err);
        setDoctorError(err.message);
      } finally {
        setLoadingDoctors(false);
      }
    };
    fetchDoctors();
  }, []);

  const bookAppointment = (appointment) => {
    setAppointments((prev) => [...prev, appointment]);
    setDoctors((dlist) =>
      dlist.map((d) => {
        if (d.id === appointment.doctorId) {
          return {
            ...d,
            availability: d.availability.map((a) =>
              a.date === appointment.date
                ? {
                    ...a,
                    slots: a.slots.filter((s) => s !== appointment.time),
                  }
                : a
            ),
          };
        }
        return d;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        doctors,
        appointments,
        bookAppointment,
        loadingDoctors,
        doctorError,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
