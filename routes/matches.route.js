import { Router } from "express";
import {
  addMatch,
  deleteMatch,
  getMatches,
} from "../controllers/matches.controller.js";

const router = Router();

router.get("/", getMatches);

router.post("/", addMatch);

router.delete("/:id", deleteMatch);

export default router;
