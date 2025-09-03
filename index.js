import express from "express";
import {ogr2ogr} from "ogr2ogr"; // ✅ Correct import
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Route to get GeoJSON by department code
app.get("/get-geojson/:deptCode", (req, res) => {
  const deptCode = req.params.deptCode;
  const filePath = path.join(
    __dirname,
    `./data/DPTO_CCDGO_${deptCode}.gpkg`
  );

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "File not found" });
  }

  try {
    const ogr = ogr2ogr(filePath);

    ogr.exec((err, data) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Error processing file" });
      }
      res.json(data);
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
