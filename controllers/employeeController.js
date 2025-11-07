const Employee = require("../models/Employee");

/**
 * Create new employee
 * Body: { empId, firstName, lastName, role, dateOfJoining, email, phone }
 */
exports.createEmployee = async (req, res) => {
  try {
    const { empId, firstName, lastName, role, dateOfJoining, email, phone } = req.body;
    if (!empId || !firstName) {
      return res.status(400).json({ success: false, message: "empId and firstName required" });
    }

    const existing = await Employee.findOne({ empId });
    if (existing) {
      return res.status(409).json({ success: false, message: "empId already exists" });
    }

    const emp = new Employee({
      empId,
      firstName,
      lastName,
      name: `${firstName} ${lastName || ""}`.trim(),
      role: role || "frontend",
      dateOfJoining,
      email,
      phone,
    });

    await emp.save();
    // return created employee
    return res.status(201).json({ success: true, data: emp });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ name: 1 });
    res.json({ success: true, data: employees });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });
    res.json({ success: true, data: emp });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
