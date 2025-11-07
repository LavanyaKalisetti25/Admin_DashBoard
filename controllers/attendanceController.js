const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");

/**
 * Save or update attendance for an employee on a specific date
 * Body: { empId, date: 'YYYY-MM-DD', status: 'present'|'absent'|'leave' }
 */
exports.markAttendance = async (req, res) => {
  try {
    const { empId, date, status } = req.body;
    if (!empId || !date) return res.status(400).json({ success: false, message: "empId and date required" });

    const emp = await Employee.findOne({ empId });
    if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });

    const dateObj = new Date(date);
    dateObj.setHours(0, 0, 0, 0);
    const attendance = await Attendance.findOneAndUpdate(
      { employee: emp._id, date: dateObj },
      { status },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return res.json({ success: true, data: attendance });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * GET monthly attendance summary for a given year.
 * Query: ?year=2025
 * Returns array for months [0..11] but only months <= current month will be included.
 * Each month: { monthIndex, presentCount, absentCount, presentPercent, absentPercent }
 */
exports.getMonthlyAttendance = async (req, res) => {
  try {
    const year = parseInt(req.query.year, 10) || new Date().getFullYear();
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonthIndex = now.getMonth();

    // get total employees (for percent)
    const totalEmployees = await Employee.countDocuments();

    // For each month up to (and including) current month if same year, otherwise all months if year < currentYear
    const maxMonth = year < currentYear ? 11 : currentMonthIndex;

    const results = [];
    for (let m = 0; m <= maxMonth; m++) {
      // build start and end date for month
      const start = new Date(year, m, 1);
      const end = new Date(year, m + 1, 1); // exclusive
      // count present by matching Attendance documents with status 'present' within date range
      const presentCount = await Attendance.countDocuments({ date: { $gte: start, $lt: end }, status: "present" });
      // we consider absent as totalEmployees - presentCount (approx)
      const absentCount = Math.max(0, totalEmployees - presentCount);
      const presentPercent = totalEmployees === 0 ? 0 : Math.round((presentCount / totalEmployees) * 100);
      const absentPercent = 100 - presentPercent;
      results.push({
        monthIndex: m,
        monthName: new Date(year, m).toLocaleString("en-US", { month: "long" }),
        presentCount,
        absentCount,
        presentPercent,
        absentPercent,
      });
    }

    return res.json({ success: true, data: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
