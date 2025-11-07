const mongoose = require("mongoose");

/**
 * Attendance document per employee per date.
 * status: "present" | "absent" | "leave"
 */
const attendanceSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  date: { type: Date, required: true }, // store date midnight UTC-local
  status: { type: String, enum: ["present", "absent", "leave"], default: "present" },
}, { timestamps: true });

attendanceSchema.index({ employee: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
