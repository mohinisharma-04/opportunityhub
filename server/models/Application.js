const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    opportunity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Opportunity",
      required: true,
    },
    status: {
      type: String,
      enum: ["Interested", "Applied", "Shortlisted", "Rejected", "Selected"],
      default: "Interested",
    },
    notes: { type: String, maxlength: 1000, default: "" },
    deadline: Date,
  },
  { timestamps: true },
);

schema.index({ user: 1, opportunity: 1 }, { unique: true });

module.exports = mongoose.model("Application", schema);
