import db from "../config/db.js";

export const getRoads = (req, res) => {
  db.query("SELECT * FROM roads", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

export const getVehicles = (req, res) => {
  db.query("SELECT * FROM vehicles", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
