const express = require("express");
const router = express.Router();
const attendanceController = require("../controllers/attendanceController");

router.post("/mark", attendanceController.markAttendance);
router.get("/monthly", attendanceController.getMonthlyAttendance);

module.exports = router;
