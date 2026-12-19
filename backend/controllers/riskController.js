import Prediction from "../models/Prediction.js";
import { createPrediction } from "../services/riskPrediction.js";

export async function predictRisk(req, res) {
  const rainfall = Number(req.body.rainfall);
  const soilMoisture = Number(req.body.soilMoisture);
  const slopeStability = Number(req.body.slopeStability);
  const historicalRisk = Number(req.body.historicalRisk);

  if (!req.body.location || typeof req.body.location !== "string" || !req.body.location.trim()) {
    return res.status(400).json({
      success: false,
      message: "location is required",
    });
  }

  if (!Number.isFinite(rainfall) || rainfall < 0 || rainfall > 1000) {
    return res.status(400).json({
      success: false,
      message: "rainfall must be a number between 0 and 1000",
    });
  }

  for (const [field, value] of [
    ["soilMoisture", soilMoisture],
    ["slopeStability", slopeStability],
    ["historicalRisk", historicalRisk],
  ]) {
    if (!Number.isFinite(value) || value < 0 || value > 100) {
      return res.status(400).json({
        success: false,
        message: `${field} must be a number between 0 and 100`,
      });
    }
  }

  const prediction = await createPrediction(req.body);

  res.status(201).json(prediction);
}

export async function getPredictions(req, res) {
  const predictions = await Prediction.find()
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  res.json(predictions);
}
