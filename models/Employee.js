const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  empId: { type: String, unique: true, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String },
  name: { type: String, required: true }, // convenience field: full name
  role: { type: String, enum: ["frontend", "backend", "devops", "qa", "other"], default: "frontend" },
  dateOfJoining: { type: Date, default: Date.now },
  email: { type: String },
  phone: { type: String },
  // any other metadata you need
}, { timestamps: true });

// pre-save to ensure name is set
employeeSchema.pre("validate", function (next) {
  if (!this.name) this.name = `${this.firstName} ${this.lastName || ""}`.trim();
  next();
});

module.exports = mongoose.model("Employee", employeeSchema);
