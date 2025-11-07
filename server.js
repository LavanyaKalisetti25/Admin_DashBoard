require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");

const employeeRoutes = require("./routes/employeeRoutes");
const statsRoutes = require("./routes/statsRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const eventRoutes = require("./routes/eventRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI || "mongodb://localhost:27017/company_admin_db");

// middleware
app.use(cors());
app.use(bodyParser.json({ limit: "5mb" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("dev"));

// routes
app.use("/api/employees", employeeRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/events", eventRoutes);

// simple health
app.get("/", (req, res) => res.send("Company Admin Backend is running"));

// global error fallback
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
