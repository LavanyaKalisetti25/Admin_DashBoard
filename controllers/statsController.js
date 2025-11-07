const Employee = require("../models/Employee");
const Event = require("../models/Event");

/**
 * Returns stats for dashboard, notably totalEmployees is computed from DB
 * Also includes tasks derived from future events (upcoming).
 */
exports.getStats = async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();
    // these fields can be real or mocked; you can compute them from other collections if you have them
    const jobApplied = 77; // placeholder / derive from JobApplication collection if you have one
    const leaveRequests = 35; // placeholder

    // Upcoming tasks/events: next 6
    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);
    const upcomingEvents = await Event.find({ date: { $gte: todayStr } }).sort({ date: 1 }).limit(6);
    const tasks = upcomingEvents.map((ev) => `${ev.date} — ${ev.title}`);

    return res.json({
      success: true,
      data: {
        totalEmployees,
        jobApplied,
        leaveRequests,
        tasks,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
