const mongoose = require("mongoose");
const Opportunity = require("../models/Opportunity");

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const contains = (text) => new RegExp(escapeRegex(text), "i");

const createOpportunity = async (req, res) => {
  try {
    const {
      title,
      organization,
      type,
      category,
      location,
      description,
      deadline,
      link,
    } = req.body || {};
    const opportunity = await Opportunity.create({
      title,
      organization,
      type,
      category,
      location,
      description,
      deadline,
      link,
      createdBy: req.user._id,
    });
    res.status(201).json({ opportunity });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getOpportunities = async (req, res) => {
  try {
    const { search, type, category, location, deadlineBefore } = req.query;
    const filter = {};

    if (typeof search === "string" && search) {
      filter.$or = [
        { title: contains(search) },
        { organization: contains(search) },
      ];
    }
    if (typeof type === "string" && type) filter.type = type;
    if (typeof category === "string" && category)
      filter.category = contains(category);
    if (typeof location === "string" && location)
      filter.location = contains(location);
    if (
      typeof deadlineBefore === "string" &&
      !Number.isNaN(Date.parse(deadlineBefore))
    ) {
      filter.deadline = { $lte: new Date(deadlineBefore) };
    }

    const opportunities = await Opportunity.find(filter).sort({ deadline: 1 });
    res.json({ opportunities });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getOpportunityById = async (req, res) => {
  try {
    const opportunity = mongoose.isValidObjectId(req.params.id)
      ? await Opportunity.findById(req.params.id)
      : null;
    if (!opportunity)
      return res.status(404).json({ message: "Opportunity not found" });
    res.json({ opportunity });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createOpportunity, getOpportunities, getOpportunityById };
