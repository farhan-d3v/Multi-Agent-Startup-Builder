const express = require("express");
const router = express.Router();
const startupWorkflow = require("../orchestrator/workflow");
const { saveStartup } = require("../models/startupModel");

router.post("/", async (req, res) => {
    try{
        const {idea} = req.body;
        if(!idea) {
            return res.status(400).json({ error: "Idea is required!!" });
        }

        const result = await startupWorkflow(idea);

        saveStartup({
            idea,
            idea_analysis: result.idea,
            research: result.research,
            product: result.product,
            review: result.review
        })

        res.json({
            success: true,
            data: result
        });

 console.log("New request:", idea);
        
    } catch (error) {
        console.error("Error in startup workflow:", error);
        res.status(500).json({ error: "An error occurred while processing the startup workflow." });
    }
});
router.get("/history", (req, res) => {
  const db = require("../db");

  db.all("SELECT * FROM startups ORDER BY id DESC", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch history" });
    }
    res.json(rows);
  });
});

module.exports = router;