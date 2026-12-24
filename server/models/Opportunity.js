const mongoose = require("mongoose");

const opportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    organization: {
      type: String,
      required: [true, "Organization is required"],
      trim: true,
    },
    type: {
      type: String,
      required: [true, "Type is required"],
      enum: ["internship", "scholarship", "hackathon", "research", "job"],
    },
    category: { type: String, trim: true, default: "General" },
    location: { type: String, trim: true, default: "Remote" },
    description: { type: String, required: [true, "Description is required"] },
    deadline: { type: Date, required: [true, "Deadline is required"] },
    link: {
      type: String,
      trim: true,
      match: [/^https?:\/\//, "Link must start with http:// or https://"],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Opportunity", opportunitySchema);
