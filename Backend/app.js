
require("dotenv").config();

var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const employeeProfileRoutes = require("./routes/employeeProfileRoutes");
const employeeDocumentRoutes = require("./routes/employeeDocumentRoutes");
const onboardingTaskRoutes = require("./routes/onboardingTaskRoutes");
const projectRoutes = require("./routes/projectRoutes");
const toolAccessRoutes = require("./routes/toolAccessRoutes");
const resignationRoutes = require("./routes/resignationRoutes");
const exitManagementRoutes = require("./routes/exitManagementRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");

var app = express();

// Connect MongoDB
connectDB();

// CORS Configuration
const allowedOrigins = [
  "http://localhost:5173",
  "https://employee360-661e.vercel.app",
  "https://employee360-4mje.vercel.app"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

// View Engine Setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

// Middleware
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/employee-profile", employeeProfileRoutes);
app.use("/api/employee-documents", employeeDocumentRoutes);
app.use("/api/onboarding-tasks", onboardingTaskRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tool-access", toolAccessRoutes);
app.use("/api/resignations", resignationRoutes);
app.use("/api/exit-management", exitManagementRoutes);
app.use("/api/employees", employeeRoutes);

// Default Express Routes
app.use("/", indexRouter);
app.use("/users", usersRouter);

// 404 Handler
app.use(function(req, res, next) {
  next(createError(404));
});

// Error Handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;

  res.locals.error =
    req.app.get("env") === "development" ? err : {};

  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
