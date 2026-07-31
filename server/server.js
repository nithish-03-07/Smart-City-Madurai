const express = require("express");
const cors = require("cors");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// All data endpoints live under /api
app.use("/api", apiRoutes);

app.get("/", (req, res) => {
  res.send("Smart City Madurai API is running. Try /api/places, /api/hospitals, /api/schools, /api/emergency, /api/events, /api/about");
});

app.listen(PORT, () => {
  console.log(`Smart City Madurai server running on http://localhost:${PORT}`);
});
