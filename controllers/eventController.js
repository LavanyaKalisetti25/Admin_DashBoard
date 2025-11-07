const Event = require("../models/Event");
const { isISODate } = require("../utils/validateDate");

/**
 * Create event
 * body: { title, date: 'YYYY-MM-DD', type, meta, createdBy }
 */
exports.createEvent = async (req, res) => {
  try {
    const { title, date, type, meta, createdBy } = req.body;
    if (!title || !date) return res.status(400).json({ success: false, message: "title and date required" });
    if (!isISODate(date)) return res.status(400).json({ success: false, message: "date must be YYYY-MM-DD" });

    const ev = new Event({ title, date, type: type || "custom", meta, createdBy });
    await ev.save();
    return res.status(201).json({ success: true, data: ev });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getEvents = async (req, res) => {
  try {
    // optionally filter by from/to date query params (YYYY-MM-DD)
    const { from, to } = req.query;
    const q = {};
    if (from) q.date = { ...(q.date || {}), $gte: from };
    if (to) q.date = { ...(q.date || {}), $lte: to };
    const events = await Event.find(q).sort({ date: 1 });
    return res.json({ success: true, data: events });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "Event not found" });
    res.json({ success: true, data: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const removed = await Event.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ success: false, message: "Event not found" });
    res.json({ success: true, message: "Event deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
