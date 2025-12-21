console.log("Starting Express server...");
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/ping", (req, res) => {
  res.send("pong");
});
app.post("/api/tailor", (req, res) => {
  const { resumeText, jobDescription, mode = "both" } = req.body || {};
  console.log("HIT /api/tailor", req.body);

  if (!resumeText || resumeText.trim().length < 50) {
    return res.status(400).send("resumeText is required (min ~50 chars).");
  }
  if (!jobDescription || jobDescription.trim().length < 50) {
    return res.status(400).send("jobDescription is required (min ~50 chars).");
  }

  // MVP response (we’ll upgrade this next)
  res.json({
    ats_keywords: ["REACT", "NODE", "EXPRESS"],
    missing_keywords: ["DOCKER", "CI/CD"],
    resume_edits: mode === "cover_letter" ? [] : [
      {
        section: "Summary",
        before: "Your current summary",
        after: "Tailor your summary to mention React + Node + Express (ONLY if true).",
        reason: "Aligns with the job description keywords."
      }
    ],
    cover_letter: mode === "resume" ? "" : `Dear Hiring Manager,\n\nI’m applying because... \n\nSincerely,\n[Your Name]`
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
