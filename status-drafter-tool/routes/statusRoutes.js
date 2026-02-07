const express = require("express");
const router = express.Router();
const db = require("../database/db");

router.post("/addStatus", (req, res) => {
    const { name, completed, progress, blockers, nextplan } = req.body;
    const date = new Date().toLocaleDateString();

    db.run(
        `INSERT INTO status (name, completed, progress, blockers, nextplan, date)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [name, completed, progress, blockers, nextplan, date],
        (err) => {
            if (err) return res.send(err);
            res.send({ message: "Status Added Successfully" });
        }
    );
});

router.get("/getStatus", (req, res) => {
    db.all("SELECT * FROM status", [], (err, rows) => {
        if (err) return res.send(err);
        res.json(rows);
    });
});

module.exports = router;
