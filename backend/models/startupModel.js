const db = require("../db");

function saveStartup(data) {
  db.run(
    `INSERT INTO startups (idea, idea_analysis, research, product_plan, review)
     VALUES (?, ?, ?, ?, ?)`,
    [
      data.idea,
      data.idea_analysis,
      data.research,
      data.product,
      data.review
    ]
  );
}

module.exports = {
  saveStartup
};