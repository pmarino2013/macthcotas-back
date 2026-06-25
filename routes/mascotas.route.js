import { Router } from "express";
import {
  getMascotas,
  updateMascotas,
} from "../controllers/mascotas.controller.js";

const router = Router();

router.get("/", getMascotas);
router.put("/:id", updateMascotas);

export default router;
