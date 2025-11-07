/**
 * Simple seed script to create sample employees and some events/attendance
 * Run: npm run seed
 */
require("dotenv").config();
const connectDB = require("../config/db");
const Employee = require("../models/Employee");
const Event = require("../models/Event");
const Attendance = require("../models/Attendance");

const URI = process.env.MONGO_URI || "mongodb://localhost:27017/company_admin_db";

async function seed() {
  await connectDB(URI);
  await Employee.deleteMany({});
  await Event.deleteMany({});
  await Attendance.deleteMany({});

  const employees = [
    { empId: "E001", firstName: "Likith", lastName: "", name: "Likith", role: "frontend" },
    { empId: "E002", firstName: "Jagadeesh", lastName: "", name: "Jagadeesh", role: "backend" },
    { empId: "E003", firstName: "Tataji", lastName: "", name: "Tataji", role: "frontend" },
    { empId: "E004", firstName: "Rohith", lastName: "", name: "Rohith", role: "backend" },
    { empId: "E005", firstName: "Vignesh", lastName: "", name: "Vignesh", role: "frontend" }
  ];

  const created = await Employee.insertMany(employees);

  // create some events
  await Event.insertMany([
    { title: "Likith Birthday", date: "2025-10-31", type: "birthday" },
    { title: "Team Outing", date: "2025-11-02", type: "task" },
    { title: "Company Meeting", date: "2025-11-11", type: "meeting" }
  ]);

  // set some attendance for last months
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  yesterday.setHours(0, 0, 0, 0);

  const arr = [];
  for (const emp of created) {
    arr.push({ employee: emp._id, date: yesterday, status: "present" });
  }
  await Attendance.insertMany(arr);

  console.log("Seed complete");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
