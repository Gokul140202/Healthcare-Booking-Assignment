import express from "express";
import cors from "cors";
import path from "path";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());


app.use("/images", express.static(path.resolve("public/images")));

app.get("/", (req, res) => {
  res.send("🩺 Healthcare Booking API is running.");
});

let doctors = [
  {
    id: "1",
    name: "Dr. Meera",
    specialization: "Cardiologist",
    profileImage: "/images/img1.jpg",
    status: "Available Today",
    bio: "10+ years experience in heart health. Focused on preventive cardiology.",
    availability: [
      { date: "2025-08-15", slots: ["10:00", "11:30", "14:00"] },
      { date: "2025-08-16", slots: ["09:00", "13:00", "15:30"] }
    ]
  },
  {
    id: "2",
    name: "Dr. Vishal",
    specialization: "Dermatologist",
    profileImage: "/images/img2.jpg",
    status: "Fully Booked",
    bio: "Skin specialist with emphasis on acne and eczema treatments.",
    availability: []
  },
  {
    id: "3",
    name: "Dr. Aisha",
    specialization: "Cardiologist",
    profileImage: "/images/img1.jpg",
    status: "Available Today",
    bio: "10+ years experience in heart health. Focused on preventive cardiology.",
    availability: [
      { date: "2025-08-10", slots: ["10:00", "11:30", "14:00"] },
      { date: "2025-08-12", slots: ["09:00", "13:00", "15:30"] }
    ]
  },
  {
    id: "4",
    name: "Dr. Rahul",
    specialization: "Dermatologist",
    profileImage: "/images/img2.jpg",
    status: "Fully Booked",
    bio: "Skin specialist with emphasis on acne and eczema treatments.",
    availability: []
  },
  {
    id: "5",
    name: "Dr. Priya",
    specialization: "Pediatrician",
    profileImage: "/images/img1.jpg",
    status: "Available Today",
    bio: "Child healthcare expert with 8 years of experience in immunizations and growth tracking.",
    availability: [
      { date: "2025-08-07", slots: ["09:30", "10:30", "16:00"] },
      { date: "2025-08-08", slots: ["11:00", "12:00"] }
    ]
  },
  {
    id: "6",
    name: "Dr. Sameer",
    specialization: "Pediatrician",
    profileImage: "/images/img2.jpg",
    status: "Available Today",
    bio: "Child healthcare expert with 8 years of experience in immunizations and growth tracking.",
    availability: [
      { date: "2025-08-01", slots: ["09:30", "10:30", "16:00"] },
      { date: "2025-08-03", slots: ["11:00", "12:00"] }
    ]
  }
];

let appointments = [];


app.get("/doctors", (req, res) => {
  res.json(doctors);
});

app.get("/doctors/:id", (req, res) => {
  const doctor = doctors.find((d) => d.id === req.params.id);
  if (!doctor) return res.status(404).json({ error: "Doctor not found" });
  res.json(doctor);
});

app.post("/appointments", (req, res) => {
  const { doctorId, patientName, email, date, time } = req.body;
  if (!doctorId || !patientName || !email || !date || !time) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const doctor = doctors.find((d) => d.id === doctorId);
  if (!doctor) return res.status(404).json({ error: "Doctor not found" });

  const day = doctor.availability.find((a) => a.date === date);
  if (!day || !day.slots.includes(time)) {
    return res.status(400).json({ error: "Slot not available" });
  }

  day.slots = day.slots.filter((s) => s !== time);
  if (doctor.availability.every((a) => a.slots.length === 0)) {
    doctor.status = "Fully Booked";
  }

  const appointment = {
    id: `${Date.now()}`,
    doctorId,
    doctorName: doctor.name,
    patientName,
    email,
    date,
    time,
    bookedAt: new Date().toISOString()
  };
  appointments.push(appointment);

  res.status(201).json({ confirmation: appointment });
});

app.get("/appointments", (req, res) => {
  res.json(appointments);
});


app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
