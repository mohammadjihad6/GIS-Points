const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let points = [];

app.get("/api/points", (req, res) => {
  console.log("GET /api/points - Returning all points.");
  res.status(200).json(points);
});

app.post("/api/points", (req, res) => {
  const { name, lat, lng } = req.body;

  if (!name || lat === undefined || lng === undefined) {
    return res
      .status(400)
      .json({ message: "Missing required fields: name, lat, lng" });
  }

  const newPoint = { name, lat, lng };
  points.push(newPoint);

  console.log("POST /api/points - Added new point:", newPoint);
  res
    .status(201)
    .json({ message: "Point added successfully", point: newPoint });
});

app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});
