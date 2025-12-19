const express = require("express");
const router = express.Router();
const Bus = require("../models/Bus");

/* =========================
   ADD MANY BUSES
========================= */
router.post("/add-many", async (req, res) => {
  try {
    const buses = await Bus.insertMany(req.body, {
      ordered: false, // allow partial insert
    });

    res.status(201).json({
      message: "Buses inserted successfully",
      insertedCount: buses.length,
      buses,
    });

  } catch (err) {
    res.status(207).json({
      message: "Some buses failed to insert",
      insertedCount: err.insertedDocs?.length || 0,
      insertedBuses: err.insertedDocs || [],
      errors: err.writeErrors || err.message,
    });
  }
});


/* =========================
   SEARCH BUSES
========================= */
router.get("/search", async (req, res) => {
  try {
    const { from, to } = req.query;

    const buses = await Bus.find({
      from: new RegExp(`^${from}$`, "i"),
      to: new RegExp(`^${to}$`, "i"),
    });

    res.json(buses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =========================
   GET BUS BY ID (KEEP LAST)
========================= */
router.get("/:id", async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);
    if (!bus) {
      return res.status(404).json({ message: "Bus not found" });
    }
    res.json(bus);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
