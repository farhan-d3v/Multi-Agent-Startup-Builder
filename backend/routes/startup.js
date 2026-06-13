const express = require("express");
const router = express.Router();
const startupWorkflow = require("../orchestrator/workflow");

router.post("/", async (req, res) => {
    try{
        const {idea} = req.body;

        const result = await startupWorkflow(idea);
        res.json(result);
    } catch (error) {
        console.error("Error in startup workflow:", error);
        res.status(500).json({ error: "An error occurred while processing the startup workflow." });
    }
});

module.exports = router;