const mongoose = require("mongoose");

/**
 * Calendar events for reminders:
 * type: 'birthday' | 'task' | 'deadline' | 'meeting' | 'custom'
 * date stored as full ISO date (YYYY-MM-DD)
 */
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: String, required: true }, // store as 'YYYY-MM-DD' for easy matching with frontend
  type: { type: String, enum: ["birthday", "task", "deadline", "meeting", "custom"], default: "custom" },
  meta: { type: mongoose.Schema.Types.Mixed }, // optional extra info
  createdBy: { type: String } // admin who added it
}, { timestamps: true });

eventSchema.index({ date: 1 });

module.exports = mongoose.model("Event", eventSchema);
