const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const DATA_DIR = path.join(__dirname, "..", "data");

// Helper: read a JSON data file
function readData(filename) {
  const filePath = path.join(DATA_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

// Helper: write a JSON data file (used for complaints)
function writeData(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// Generic search across a collection's text fields
function searchCollection(collection, query) {
  if (!query) return collection;
  const q = query.toLowerCase();
  return collection.filter((item) =>
    Object.values(item).some(
      (val) => typeof val === "string" && val.toLowerCase().includes(q)
    )
  );
}

// --- About City ---
router.get("/about", (req, res) => {
  res.json(readData("about.json"));
});

// --- Tourist Places ---
router.get("/places", (req, res) => {
  const places = readData("places.json");
  res.json(searchCollection(places, req.query.q));
});

// --- Hospitals ---
router.get("/hospitals", (req, res) => {
  const hospitals = readData("hospitals.json");
  res.json(searchCollection(hospitals, req.query.q));
});

// --- Schools & Colleges ---
router.get("/schools", (req, res) => {
  const schools = readData("schools.json");
  res.json(searchCollection(schools, req.query.q));
});

// --- Emergency Contacts ---
router.get("/emergency", (req, res) => {
  const emergency = readData("emergency.json");
  res.json(searchCollection(emergency, req.query.q));
});

// --- City Events ---
router.get("/events", (req, res) => {
  const events = readData("events.json");
  res.json(searchCollection(events, req.query.q));
});

// --- Complaints (demo: persisted to a JSON file) ---
router.get("/complaints", (req, res) => {
  ensureComplaintsFile();
  res.json(readData("complaints.json"));
});

router.post("/complaints", (req, res) => {
  const { name, category, description } = req.body;
  if (!description || !description.trim()) {
    return res.status(400).json({ error: "Description is required." });
  }
  ensureComplaintsFile();
  const complaints = readData("complaints.json");
  const newComplaint = {
    id: complaints.length ? complaints[complaints.length - 1].id + 1 : 1,
    name: name && name.trim() ? name.trim() : "Anonymous",
    category: category || "General",
    description: description.trim(),
    status: "Submitted",
    createdAt: new Date().toISOString(),
  };
  complaints.push(newComplaint);
  writeData("complaints.json", complaints);
  res.status(201).json(newComplaint);
});

function ensureComplaintsFile() {
  const filePath = path.join(DATA_DIR, "complaints.json");
  if (!fs.existsSync(filePath)) {
    writeData("complaints.json", []);
  }
}

// --- Global search across all categories ---
router.get("/search", (req, res) => {
  const q = req.query.q || "";
  const results = {
    places: searchCollection(readData("places.json"), q),
    hospitals: searchCollection(readData("hospitals.json"), q),
    schools: searchCollection(readData("schools.json"), q),
    emergency: searchCollection(readData("emergency.json"), q),
    events: searchCollection(readData("events.json"), q),
  };
  res.json(results);
});

module.exports = router;
