const mongoose = require("mongoose");
const Application = require("../models/Application");
const Opportunity = require("../models/Opportunity");

const handleError = (res, error) => {
  if (error.code === 11000)
    return res.status(409).json({ message: "Already saved" });
  if (error.name === "ValidationError")
    return res.status(400).json({ message: error.message });
  console.error(error);
  res.status(500).json({ message: "Server error" });
};

const findOwn = (req) =>
  mongoose.isValidObjectId(req.params.id)
    ? Application.findOne({ _id: req.params.id, user: req.user._id })
    : null;

const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user._id,
    }).populate("opportunity");
    res.json({ applications });
  } catch (error) {
    handleError(res, error);
  }
};

const saveOpportunity = async (req, res) => {
  try {
    const { opportunityId } = req.body || {};
    if (
      !mongoose.isValidObjectId(opportunityId) ||
      !(await Opportunity.exists({ _id: opportunityId }))
    ) {
      return res.status(404).json({ message: "Opportunity not found" });
    }
    const application = await Application.create({
      user: req.user._id,
      opportunity: opportunityId,
    });
    res.status(201).json({ application });
  } catch (error) {
    handleError(res, error);
  }
};

const updateApplication = async (req, res) => {
  try {
    const application = await findOwn(req);
    if (!application)
      return res.status(404).json({ message: "Application not found" });
    for (const key of ["status", "notes", "deadline"]) {
      if (req.body?.[key] !== undefined) application[key] = req.body[key];
    }
    await application.save();
    res.json({ application });
  } catch (error) {
    handleError(res, error);
  }
};

const deleteApplication = async (req, res) => {
  try {
    const application = await findOwn(req);
    if (!application)
      return res.status(404).json({ message: "Application not found" });
    await application.deleteOne();
    res.json({ message: "Removed" });
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = {
  getApplications,
  saveOpportunity,
  updateApplication,
  deleteApplication,
};
