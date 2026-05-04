//imports
import express, { urlencoded } from "express";
import expressEjsLayouts from "express-ejs-layouts";
import path from "path";

const app = express();

//configuration
app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(expressEjsLayouts);
app.set("view engine", "ejs");
app.set("views", path.resolve("src", "views"));

//routes
// Home page
app.get("/", (req, res) => {
  res.render("home", { title: "Home" });
});

// Job Seeker Routes
app.get("/jobs", (req, res) => {
  res.render("jobs-list", { title: "Browse Jobs" });
});

app.get("/jobs/:id", (req, res) => {
  res.render("job-details", { title: "Job Details" });
});

app.get("/jobs/:id/apply", (req, res) => {
  res.render("apply-job", { title: "Apply for Job" });
});

// Recruiter Routes
app.get("/recruiter/dashboard", (req, res) => {
  res.render("recruiter-dashboard", { title: "Recruiter Dashboard" });
});

app.get("/recruiter/create-job", (req, res) => {
  res.render("create-job", { title: "Create Job" });
});

app.get("/recruiter/edit-job/:id", (req, res) => {
  res.render("edit-job", { title: "Edit Job" });
});

export default app;
