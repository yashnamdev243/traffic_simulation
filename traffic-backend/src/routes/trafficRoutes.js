import express from "express";
import { getRoads, getVehicles } from "../controllers/trafficController.js";

const router = express.Router();

router.get("/roads", getRoads);
router.get("/vehicles", getVehicles);

export default router;
