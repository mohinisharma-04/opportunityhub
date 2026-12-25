require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const connectDB = require("./config/db");

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 5000;

const limiter = (minutes, limit, message) =>
  rateLimit({ windowMs: minutes * 60 * 1000, limit, message: { message } });

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

app.use(
  ["/api/auth/login", "/api/auth/register"],
  limiter(15, 10, "Too many attempts. Try again in 15 minutes"),
);
app.use("/api/ai", limiter(60, 20, "AI limit reached. Try again in an hour"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/opportunities", require("./routes/opportunityRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));
app.use("/api/resume", require("./routes/resumeRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "OpportunityHub API is running" });
});

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

app.use((error, req, res, next) => {
  const status = error.status || 500;
  if (status === 500) console.error(error);
  res
    .status(status)
    .json({ message: status === 500 ? "Server error" : "Invalid request" });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
